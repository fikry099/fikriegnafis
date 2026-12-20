const musicPath = '/audio/ambient.mp3'
const musicVolume = 0.32

let audioContext: AudioContext | null = null
let backgroundMusic: HTMLAudioElement | null = null
let musicAvailability: Promise<boolean> | null = null
let musicStarting = false
let proceduralMusic: {
  master: GainNode
  oscillators: OscillatorNode[]
  interval: number
} | null = null

function getAudioContext() {
  if (typeof window === 'undefined' || !window.AudioContext) return null
  audioContext ??= new window.AudioContext()
  return audioContext
}

function getRunningContext() {
  const context = getAudioContext()
  if (!context) return null

  if (context.state !== 'running') {
    void context
      .resume()
      .then(() => void startBackgroundMusic())
      .catch(() => undefined)
    return null
  }
  return context
}

function playTone(
  frequency: number,
  endFrequency: number,
  duration: number,
  volume: number,
  type: OscillatorType,
) {
  const context = getRunningContext()
  if (!context) return

  const now = context.currentTime
  const oscillator = context.createOscillator()
  const gain = context.createGain()
  oscillator.type = type
  oscillator.frequency.setValueAtTime(frequency, now)
  oscillator.frequency.exponentialRampToValueAtTime(
    Math.max(1, endFrequency),
    now + duration,
  )
  gain.gain.setValueAtTime(0.0001, now)
  gain.gain.exponentialRampToValueAtTime(volume, now + 0.008)
  gain.gain.exponentialRampToValueAtTime(0.0001, now + duration)
  oscillator.connect(gain)
  gain.connect(context.destination)
  oscillator.start(now)
  oscillator.stop(now + duration + 0.01)
}

export function playHoverSound() {
  playTone(760, 580, 0.055, 0.08, 'sine')
}

export function playClickSound() {
  playTone(320, 185, 0.09, 0.25, 'triangle')
}

export function playWhooshSound() {
  const context = getRunningContext()
  if (!context) return

  const duration = 0.34
  const now = context.currentTime
  const sampleCount = Math.ceil(context.sampleRate * duration)
  const buffer = context.createBuffer(1, sampleCount, context.sampleRate)
  const channel = buffer.getChannelData(0)

  for (let index = 0; index < sampleCount; index += 1) {
    const fade = 1 - index / sampleCount
    channel[index] = (Math.random() * 2 - 1) * fade
  }

  const source = context.createBufferSource()
  const filter = context.createBiquadFilter()
  const gain = context.createGain()
  source.buffer = buffer
  filter.type = 'lowpass'
  filter.frequency.setValueAtTime(900, now)
  filter.frequency.exponentialRampToValueAtTime(240, now + duration)
  gain.gain.setValueAtTime(0.0001, now)
  gain.gain.exponentialRampToValueAtTime(0.15, now + 0.055)
  gain.gain.exponentialRampToValueAtTime(0.0001, now + duration)
  source.connect(filter)
  filter.connect(gain)
  gain.connect(context.destination)
  source.start(now)
  source.stop(now + duration)
}

async function hasBackgroundMusic() {
  if (!musicAvailability) {
    musicAvailability = fetch(musicPath, {
      headers: { Range: 'bytes=0-0' },
    })
      .then(async (response) => {
        await response.arrayBuffer()
        return (
          response.ok &&
          response.headers.get('content-type')?.startsWith('audio/') === true
        )
      })
      .catch(() => false)
  }
  return musicAvailability
}

function startProceduralMusic(context: AudioContext) {
  if (proceduralMusic || context.state !== 'running') return

  const master = context.createGain()
  master.gain.setValueAtTime(musicVolume, context.currentTime)
  master.connect(context.destination)

  const padFrequencies = [110, 164.81, 220]
  const padLevels = [0.1, 0.065, 0.04]
  const oscillators = padFrequencies.map((frequency, index) => {
    const oscillator = context.createOscillator()
    const gain = context.createGain()
    oscillator.type = 'sine'
    oscillator.frequency.setValueAtTime(frequency, context.currentTime)
    gain.gain.setValueAtTime(padLevels[index], context.currentTime)
    oscillator.connect(gain)
    gain.connect(master)
    oscillator.start()
    return oscillator
  })

  const chords = [
    [110, 164.81, 220],
    [98, 146.83, 196],
    [130.81, 196, 261.63],
    [87.31, 130.81, 174.61],
  ]
  const melody = [392, 493.88, 587.33, 493.88, 440, 392, 329.63, 392]
  let step = 0
  const playNote = () => {
    if (context.state !== 'running') return

    const now = context.currentTime
    if (step % melody.length === 0) {
      const chord = chords[(step / melody.length) % chords.length]
      oscillators.forEach((oscillator, index) => {
        oscillator.frequency.setTargetAtTime(chord[index], now, 1.1)
      })
    }

    const note = context.createOscillator()
    const noteGain = context.createGain()
    const filter = context.createBiquadFilter()
    note.type = 'sine'
    note.frequency.setValueAtTime(melody[step % melody.length], now)
    filter.type = 'lowpass'
    filter.frequency.setValueAtTime(1200, now)
    noteGain.gain.setValueAtTime(0.0001, now)
    noteGain.gain.exponentialRampToValueAtTime(0.16, now + 0.035)
    noteGain.gain.exponentialRampToValueAtTime(0.0001, now + 1.55)
    note.connect(filter)
    filter.connect(noteGain)
    noteGain.connect(master)
    note.start(now)
    note.stop(now + 1.6)
    step += 1
  }
  playNote()
  const interval = window.setInterval(playNote, 1800)

  proceduralMusic = { master, oscillators, interval }
}

async function startBackgroundMusic() {
  if (backgroundMusic || musicStarting) return
  musicStarting = true

  try {
    const hasLocalMusic = await hasBackgroundMusic()

    if (!hasLocalMusic) {
      const context = getAudioContext()
      if (context) startProceduralMusic(context)
      return
    }

    const music = new Audio(musicPath)
    music.loop = true
    music.volume = musicVolume

    try {
      await music.play()
      backgroundMusic = music
    } catch {
      music.pause()
      const context = getAudioContext()
      if (context) startProceduralMusic(context)
    }
  } finally {
    musicStarting = false
  }
}

export function enableAudio() {
  const context = getAudioContext()
  if (!context) return

  void context
    .resume()
    .then(() => {
      void startBackgroundMusic()
    })
    .catch(() => undefined)
}

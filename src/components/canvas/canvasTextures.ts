import {
  CanvasTexture,
  RepeatWrapping,
  SRGBColorSpace,
} from 'three'

interface CertificateDesign {
  heading: string
  accent: string
  seal: string
}

function createCanvasTexture(
  width: number,
  height: number,
  draw: (context: CanvasRenderingContext2D) => void,
) {
  const canvas = document.createElement('canvas')
  canvas.width = width
  canvas.height = height

  const context = canvas.getContext('2d')
  if (!context) {
    throw new Error('Unable to create a 2D canvas context for scene textures.')
  }

  draw(context)

  const texture = new CanvasTexture(canvas)
  texture.colorSpace = SRGBColorSpace
  return texture
}

export function createWoodFloorTexture() {
  const texture = createCanvasTexture(1024, 1024, (context) => {
    context.fillStyle = '#292b38'
    context.fillRect(0, 0, 1024, 1024)

    for (let row = 0; row < 8; row += 1) {
      const top = row * 128
      context.fillStyle = row % 2 === 0 ? '#2b2e3c' : '#30313d'
      context.fillRect(0, top, 1024, 128)

      context.strokeStyle = 'rgba(7, 11, 20, 0.58)'
      context.lineWidth = 3
      context.beginPath()
      context.moveTo(0, top)
      context.lineTo(1024, top)
      context.stroke()

      const offset = row % 2 === 0 ? 128 : 0
      for (let joint = offset; joint < 1024; joint += 256) {
        context.beginPath()
        context.moveTo(joint, top)
        context.lineTo(joint, top + 128)
        context.stroke()
      }

      for (let grain = 0; grain < 5; grain += 1) {
        const grainY = top + 18 + grain * 21
        context.strokeStyle =
          grain % 2 === 0
            ? 'rgba(151, 155, 173, 0.055)'
            : 'rgba(6, 10, 18, 0.12)'
        context.lineWidth = grain % 2 === 0 ? 1 : 2
        context.beginPath()
        context.moveTo(12, grainY)
        context.bezierCurveTo(270, grainY - 5, 650, grainY + 6, 1012, grainY - 2)
        context.stroke()
      }
    }

    context.strokeStyle = 'rgba(160, 173, 191, 0.08)'
    context.lineWidth = 1
    context.strokeRect(1, 1, 1022, 1022)
  })

  texture.wrapS = RepeatWrapping
  texture.wrapT = RepeatWrapping
  texture.repeat.set(8, 8)
  return texture
}

export function createBedFabricTexture() {
  const texture = createCanvasTexture(256, 256, (context) => {
    context.fillStyle = '#344158'
    context.fillRect(0, 0, 256, 256)

    context.strokeStyle = 'rgba(207, 220, 237, 0.1)'
    context.lineWidth = 2
    for (let offset = -256; offset < 512; offset += 24) {
      context.beginPath()
      context.moveTo(offset, 0)
      context.lineTo(offset + 256, 256)
      context.stroke()
    }

    context.strokeStyle = 'rgba(12, 19, 32, 0.12)'
    context.lineWidth = 1
    for (let y = 16; y < 256; y += 32) {
      context.beginPath()
      context.moveTo(0, y)
      context.lineTo(256, y)
      context.stroke()
    }
  })

  texture.wrapS = RepeatWrapping
  texture.wrapT = RepeatWrapping
  texture.repeat.set(2, 3)
  return texture
}

export function createCertificateTexture({
  heading,
  accent,
  seal,
}: CertificateDesign) {
  return createCanvasTexture(512, 640, (context) => {
    context.fillStyle = '#e8e1cf'
    context.fillRect(0, 0, 512, 640)

    context.strokeStyle = '#aa9670'
    context.lineWidth = 8
    context.strokeRect(18, 18, 476, 604)
    context.strokeStyle = 'rgba(105, 91, 67, 0.48)'
    context.lineWidth = 2
    context.strokeRect(32, 32, 448, 576)

    context.fillStyle = accent
    context.fillRect(36, 44, 440, 82)

    context.fillStyle = '#f7f2e7'
    context.textAlign = 'center'
    context.font = 'bold 22px sans-serif'
    context.fillText('FIKRI EGNAFIS', 256, 78)
    context.font = '14px sans-serif'
    context.fillText('CERTIFICATE OF ACHIEVEMENT', 256, 105)

    context.fillStyle = '#413a31'
    context.font = 'bold 25px sans-serif'
    context.fillText(heading, 256, 190)

    context.fillStyle = '#877c6d'
    context.font = '16px sans-serif'
    context.fillText('has successfully participated in', 256, 235)

    context.fillStyle = accent
    context.fillRect(102, 274, 308, 9)

    context.fillStyle = '#746a5d'
    for (let index = 0; index < 4; index += 1) {
      const lineWidth = index === 1 ? 228 : 284 - index * 14
      context.fillRect((512 - lineWidth) / 2, 320 + index * 34, lineWidth, 5)
    }

    context.strokeStyle = accent
    context.lineWidth = 5
    context.beginPath()
    context.arc(391, 515, 49, 0, Math.PI * 2)
    context.stroke()
    context.fillStyle = accent
    context.font = 'bold 27px sans-serif'
    context.fillText(seal, 391, 525)

    context.strokeStyle = '#8a806f'
    context.lineWidth = 2
    context.beginPath()
    context.moveTo(92, 536)
    context.lineTo(250, 536)
    context.stroke()
    context.fillStyle = '#746a5d'
    context.font = '13px sans-serif'
    context.textAlign = 'left'
    context.fillText('ISSUED 2026', 92, 560)
  })
}

export function createIndonesiaMapTexture() {
  return createCanvasTexture(768, 480, (context) => {
    context.fillStyle = '#c7b995'
    context.fillRect(0, 0, 768, 480)

    context.strokeStyle = 'rgba(87, 111, 94, 0.19)'
    context.lineWidth = 1
    for (let x = 48; x < 768; x += 64) {
      context.beginPath()
      context.moveTo(x, 0)
      context.lineTo(x, 480)
      context.stroke()
    }
    for (let y = 40; y < 480; y += 56) {
      context.beginPath()
      context.moveTo(0, y)
      context.lineTo(768, y)
      context.stroke()
    }

    const islands = [
      [[122, 132], [165, 149], [172, 190], [154, 231], [142, 282], [119, 308], [105, 271], [91, 225], [102, 177]],
      [[254, 117], [299, 112], [333, 145], [326, 191], [302, 230], [270, 218], [247, 179], [238, 143]],
      [[362, 176], [387, 155], [403, 177], [391, 201], [416, 218], [401, 238], [380, 222], [373, 259], [356, 247], [365, 215], [346, 198]],
      [[237, 300], [276, 291], [317, 296], [351, 307], [383, 313], [365, 326], [326, 331], [286, 324], [249, 319]],
      [[389, 321], [411, 326], [424, 333], [410, 340], [391, 337]],
      [[446, 337], [474, 340], [499, 348], [485, 355], [457, 351]],
      [[527, 193], [572, 177], [620, 184], [651, 206], [641, 232], [610, 245], [580, 238], [552, 252], [526, 229]],
      [[198, 332], [214, 334], [220, 340], [203, 341]],
    ]

    context.fillStyle = '#758b72'
    context.strokeStyle = '#5c755f'
    context.lineWidth = 3
    islands.forEach((points) => {
      context.beginPath()
      points.forEach(([x, y], index) => {
        if (index === 0) context.moveTo(x, y)
        else context.lineTo(x, y)
      })
      context.closePath()
      context.fill()
      context.stroke()
    })

    context.fillStyle = 'rgba(71, 91, 72, 0.72)'
    context.font = 'bold 17px sans-serif'
    context.textAlign = 'left'
    context.fillText('INDONESIA', 40, 56)
    context.font = '12px sans-serif'
    context.fillText('NUSANTARA · 2026', 40, 77)

    const pinX = 315
    const pinY = 312
    const glow = context.createRadialGradient(pinX, pinY, 2, pinX, pinY, 35)
    glow.addColorStop(0, 'rgba(255, 179, 71, 0.5)')
    glow.addColorStop(1, 'rgba(255, 179, 71, 0)')
    context.fillStyle = glow
    context.beginPath()
    context.arc(pinX, pinY, 35, 0, Math.PI * 2)
    context.fill()

    context.fillStyle = '#f08c56'
    context.beginPath()
    context.arc(pinX, pinY, 9, 0, Math.PI * 2)
    context.fill()
    context.strokeStyle = '#fff0d4'
    context.lineWidth = 3
    context.stroke()

    context.fillStyle = '#4d5342'
    context.font = 'bold 15px sans-serif'
    context.fillText('Yogyakarta, ID', 365, 358)
  })
}

export function createPhoneLockscreenTexture() {
  return createCanvasTexture(360, 600, (context) => {
    const gradient = context.createLinearGradient(0, 0, 360, 600)
    gradient.addColorStop(0, '#14243a')
    gradient.addColorStop(1, '#28536b')
    context.fillStyle = gradient
    context.fillRect(0, 0, 360, 600)

    context.fillStyle = 'rgba(214, 232, 247, 0.82)'
    context.font = '16px sans-serif'
    context.textAlign = 'left'
    context.fillText('●  ●  ●', 26, 34)
    context.textAlign = 'right'
    context.fillText('100%', 334, 34)

    context.fillStyle = '#f1f5f9'
    context.textAlign = 'center'
    drawPhoneLockscreenTime(context, new Date())

    const avatar = context.createLinearGradient(100, 245, 260, 405)
    avatar.addColorStop(0, '#f2be83')
    avatar.addColorStop(1, '#db8e68')
    context.fillStyle = avatar
    context.beginPath()
    context.arc(180, 305, 66, 0, Math.PI * 2)
    context.fill()
    context.fillStyle = '#24374b'
    context.beginPath()
    context.arc(180, 286, 24, 0, Math.PI * 2)
    context.fill()
    context.beginPath()
    context.ellipse(180, 342, 43, 26, 0, Math.PI, Math.PI * 2)
    context.fill()

    context.fillStyle = '#f1f5f9'
    context.font = 'bold 22px sans-serif'
    context.fillText('Fikri Egnafis', 180, 404)

    context.fillStyle = 'rgba(226, 238, 246, 0.75)'
    for (let index = 0; index < 3; index += 1) {
      const lineWidth = [196, 158, 182][index]
      context.fillRect((360 - lineWidth) / 2, 438 + index * 20, lineWidth, 5)
    }

    context.fillStyle = 'rgba(10, 21, 33, 0.46)'
    context.fillRect(24, 530, 312, 44)
    context.fillStyle = '#d4e5ef'
    context.textAlign = 'center'
    context.font = '14px sans-serif'
    context.fillText('Swipe up to unlock', 180, 558)
  })
}

const weekdays = [
  'SUNDAY',
  'MONDAY',
  'TUESDAY',
  'WEDNESDAY',
  'THURSDAY',
  'FRIDAY',
  'SATURDAY',
]

function drawPhoneLockscreenTime(
  context: CanvasRenderingContext2D,
  date: Date,
) {
  const wibTime = new Date(date.getTime() + 7 * 60 * 60 * 1000)
  const hours = String(wibTime.getUTCHours()).padStart(2, '0')
  const minutes = String(wibTime.getUTCMinutes()).padStart(2, '0')

  const gradient = context.createLinearGradient(0, 0, 360, 600)
  gradient.addColorStop(0, '#14243a')
  gradient.addColorStop(1, '#28536b')
  context.fillStyle = gradient
  context.fillRect(55, 80, 250, 130)

  context.fillStyle = '#f1f5f9'
  context.textAlign = 'center'
  context.font = 'bold 76px sans-serif'
  context.fillText(`${hours}:${minutes}`, 180, 160)
  context.font = '20px sans-serif'
  context.fillStyle = '#b7c9d8'
  context.fillText(`${weekdays[wibTime.getUTCDay()]}  ·  YOGYAKARTA`, 180, 196)
}

export function updatePhoneLockscreenTime(
  texture: CanvasTexture,
  date = new Date(),
) {
  const context = texture.image.getContext('2d')
  if (!context) {
    throw new Error('Unable to access the phone lockscreen canvas context.')
  }

  drawPhoneLockscreenTime(context, date)
  texture.needsUpdate = true
}

export function createServerLabelTexture() {
  return createCanvasTexture(256, 96, (context) => {
    context.fillStyle = '#17212d'
    context.fillRect(0, 0, 256, 96)

    context.strokeStyle = '#3f5366'
    context.lineWidth = 5
    context.strokeRect(4, 4, 248, 88)

    context.fillStyle = '#b9d8e8'
    context.textAlign = 'center'
    context.textBaseline = 'middle'
    context.font = 'bold 42px sans-serif'
    context.fillText('codelight', 128, 48)
  })
}

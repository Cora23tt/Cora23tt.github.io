const canvas = document.querySelector('canvas')
canvas.width = window.innerWidth
canvas.height = window.innerHeight

const ctx = canvas.getContext('2d')

const TOTAL = 100
const petalArray = []

// Detect mobile to reduce speed
const isMobile = window.innerWidth < 768
const SPEED_SCALE = isMobile ? 0.45 : 0.70   // падение СТАБИЛЬНОЕ

const petalImg = new Image()
petalImg.src = 'https://djjjk9bjm164h.cloudfront.net/petal.png'

// "Ветер", который влияет только на горизонтальный дрейф,
// но НЕ ускоряет падение вниз.
let windDirection = 0

function touchHandler(e) {
    const pos = (e.clientX || (e.touches ? e.touches[0].clientX : 0))
    windDirection = (pos / window.innerWidth - 0.5) * 2   // от -1 до +1
}

window.addEventListener('mousemove', touchHandler)
window.addEventListener('touchmove', touchHandler)

petalImg.addEventListener('load', () => {
    for (let i = 0; i < TOTAL; i++) {
        petalArray.push(new Petal())
    }
    render()
})

function render() {
    ctx.clearRect(0, 0, canvas.width, canvas.height)
    petalArray.forEach(petal => petal.animate())
    requestAnimationFrame(render)
}

window.addEventListener('resize', () => {
    canvas.width = window.innerWidth
    canvas.height = window.innerHeight
})


class Petal {
    constructor() {
        this.reset(true)
    }

    reset(fromTop = false) {
        this.x = Math.random() * canvas.width
        this.y = fromTop ? -Math.random() * canvas.height : -50

        this.w = 25 + Math.random() * 15
        this.h = 20 + Math.random() * 10
        this.opacity = this.w / 40
        this.flip = Math.random()

        this.xSpeed = 0.6 + Math.random() * 1.4   // мягкое боковое скольжение
        this.ySpeed = 0.6 + Math.random() * 0.9   // стабильное падение
        this.flipSpeed = Math.random() * 0.03
    }

    draw() {
        ctx.globalAlpha = this.opacity
        ctx.drawImage(
            petalImg,
            this.x,
            this.y,
            this.w * (0.6 + (Math.abs(Math.cos(this.flip)) / 3)),
            this.h * (0.8 + (Math.abs(Math.sin(this.flip)) / 5))
        )
    }

    animate() {
        // Скорость НЕ зависит от мыши
        this.x += (this.xSpeed + windDirection * 1.2) * SPEED_SCALE
        this.y += this.ySpeed * SPEED_SCALE
        this.flip += this.flipSpeed

        if (this.y > canvas.height || this.x > canvas.width + 50 || this.x < -50) {
            this.reset()
        }

        this.draw()
    }
}

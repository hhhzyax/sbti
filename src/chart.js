export class RadarChart {
  constructor(canvas, dimensionOrder, dimensions, dimLevels, vectorMapping) {
    const dpr = window.devicePixelRatio || 1
    const size = Math.min(canvas.parentElement?.clientWidth || 360, 360)
    canvas.width = size * dpr
    canvas.height = size * dpr
    canvas.style.width = `${size}px`
    canvas.style.height = `${size}px`

    this.canvas = canvas
    this.ctx = canvas.getContext('2d')
    this.ctx.scale(dpr, dpr)
    this.dimensionOrder = dimensionOrder
    this.dimensions = dimensions
    this.dimLevels = dimLevels
    this.vectorMapping = vectorMapping
    this.n = dimensionOrder.length
    this.cx = size / 2
    this.cy = size / 2
    this.r = Math.min(this.cx, this.cy) - 48
  }

  draw() {
    const { ctx, cx, cy, r, n } = this
    ctx.clearRect(0, 0, this.canvas.width, this.canvas.height)

    const levels = 3
    const primary = '#4c6752'
    const gridColor = '#d4e0d6'
    const labelColor = '#5a6b5c'

    // 网格同心多边形
    for (let lv = 1; lv <= levels; lv++) {
      const rr = (r * lv) / levels
      ctx.beginPath()
      for (let i = 0; i < n; i++) {
        const angle = (2 * Math.PI * i) / n - Math.PI / 2
        const x = cx + rr * Math.cos(angle)
        const y = cy + rr * Math.sin(angle)
        i === 0 ? ctx.moveTo(x, y) : ctx.lineTo(x, y)
      }
      ctx.closePath()
      ctx.strokeStyle = gridColor
      ctx.lineWidth = 1
      ctx.stroke()
    }

    // 轴线
    for (let i = 0; i < n; i++) {
      const angle = (2 * Math.PI * i) / n - Math.PI / 2
      ctx.beginPath()
      ctx.moveTo(cx, cy)
      ctx.lineTo(cx + r * Math.cos(angle), cy + r * Math.sin(angle))
      ctx.strokeStyle = gridColor
      ctx.lineWidth = 1
      ctx.stroke()
    }

    // 数据多边形
    ctx.beginPath()
    for (let i = 0; i < n; i++) {
      const dim = this.dimensionOrder[i]
      const val = this.vectorMapping[this.dimLevels[dim] ?? 'M']
      const ratio = val / 3
      const angle = (2 * Math.PI * i) / n - Math.PI / 2
      const x = cx + r * ratio * Math.cos(angle)
      const y = cy + r * ratio * Math.sin(angle)
      i === 0 ? ctx.moveTo(x, y) : ctx.lineTo(x, y)
    }
    ctx.closePath()
    ctx.fillStyle = 'rgba(76, 103, 82, 0.18)'
    ctx.fill()
    ctx.strokeStyle = primary
    ctx.lineWidth = 2
    ctx.stroke()

    // 数据点
    for (let i = 0; i < n; i++) {
      const dim = this.dimensionOrder[i]
      const val = this.vectorMapping[this.dimLevels[dim] ?? 'M']
      const ratio = val / 3
      const angle = (2 * Math.PI * i) / n - Math.PI / 2
      const x = cx + r * ratio * Math.cos(angle)
      const y = cy + r * ratio * Math.sin(angle)
      ctx.beginPath()
      ctx.arc(x, y, 3.5, 0, 2 * Math.PI)
      ctx.fillStyle = primary
      ctx.fill()
    }

    // 标签
    ctx.font = '11px -apple-system, sans-serif'
    ctx.fillStyle = labelColor
    ctx.textAlign = 'center'
    ctx.textBaseline = 'middle'
    for (let i = 0; i < n; i++) {
      const dim = this.dimensionOrder[i]
      const name = this.dimensions[dim]?.name ?? dim
      const angle = (2 * Math.PI * i) / n - Math.PI / 2
      const labelR = r + 28
      const x = cx + labelR * Math.cos(angle)
      const y = cy + labelR * Math.sin(angle)
      ctx.fillText(name, x, y)
    }
  }
}

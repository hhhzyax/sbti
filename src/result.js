import { matchPersonality } from './engine.js'
import { RadarChart } from './chart.js'
import { showPage } from './utils.js'

export function showResult(answers, questions, dimensions, types, config) {
  const result = matchPersonality(answers, questions, types, config)
  const { type, similarity, dimLevels, dimScores } = result

  document.getElementById('type-code').textContent = type.code
  document.getElementById('type-name').textContent = type.cn
  document.getElementById('match-rate').innerHTML = `匹配度 <strong>${similarity}%</strong>`
  document.getElementById('type-intro').textContent = type.intro
  document.getElementById('type-desc').textContent = type.desc

  // 维度条形图
  const breakdownEl = document.getElementById('dimension-breakdown')
  if (result.isDrunk || !dimLevels || Object.keys(dimLevels).length === 0) {
    breakdownEl.innerHTML = ''
  } else {
    const levelPct = { L: 33, M: 66, H: 100 }
    const levelLabel = { L: 'L', M: 'M', H: 'H' }
    let html = '<h3>维度解析</h3>'
    for (const dim of config.dimensionOrder) {
      const lv = dimLevels[dim] ?? 'M'
      const info = dimensions[dim]
      const desc = info?.[{ L: 'lowDesc', M: 'midDesc', H: 'highDesc' }[lv]] ?? ''
      html += `
        <div class="dim-item" title="${desc}">
          <span class="dim-label">${info?.name ?? dim}</span>
          <div class="dim-bar-wrap">
            <div class="dim-bar" style="width:${levelPct[lv]}%"></div>
          </div>
          <span class="dim-level">${levelLabel[lv]}</span>
        </div>`
    }
    breakdownEl.innerHTML = html
  }

  // 雷达图
  const canvas = document.getElementById('radar-chart')
  if (!result.isDrunk && dimLevels && Object.keys(dimLevels).length > 0) {
    const chart = new RadarChart(canvas, config.dimensionOrder, dimensions, dimLevels, config.vectorMapping)
    chart.draw()
  } else {
    const ctx = canvas.getContext('2d')
    ctx.clearRect(0, 0, canvas.width, canvas.height)
    ctx.font = '48px sans-serif'
    ctx.textAlign = 'center'
    ctx.textBaseline = 'middle'
    ctx.fillText('🍺', canvas.width / 2, canvas.height / 2)
  }

  showPage('result-page')

  // 重新测试
  document.getElementById('retry-btn').addEventListener('click', () => {
    location.reload()
  })

  // 分享
  document.getElementById('share-btn').addEventListener('click', () => {
    const shareText = `我在 SBTI 人格测试中得到了【${type.cn}（${type.code}）】，匹配度 ${similarity}%！\n${type.intro}`

    const doShare = (extraText = '') => {
      const full = extraText || shareText
      if (navigator.share) {
        navigator.share({ title: 'SBTI 人格测试', text: full }).catch(() => copyFallback(full))
      } else {
        copyFallback(full)
      }
    }

    // 尝试生成分享卡片并转为图片
    try {
      const card = document.createElement('canvas')
      card.width = 600
      card.height = 300
      const ctx = card.getContext('2d')
      ctx.fillStyle = '#f0f4f1'
      ctx.fillRect(0, 0, 600, 300)
      ctx.fillStyle = '#4c6752'
      ctx.fillRect(0, 0, 8, 300)
      ctx.fillStyle = '#2c3e2e'
      ctx.font = 'bold 48px sans-serif'
      ctx.fillText(type.cn, 40, 80)
      ctx.fillStyle = '#4c6752'
      ctx.font = 'bold 20px sans-serif'
      ctx.fillText(type.code, 40, 120)
      ctx.fillStyle = '#5a6b5c'
      ctx.font = '16px sans-serif'
      ctx.fillText(`匹配度 ${similarity}%`, 40, 155)
      const intro = type.intro
      ctx.fillStyle = '#8a9a8c'
      ctx.font = '14px sans-serif'
      wrapText(ctx, intro, 40, 195, 520, 22)
      ctx.fillStyle = '#8a9a8c'
      ctx.font = '12px sans-serif'
      ctx.fillText('SBTI 人格测试', 40, 275)

      card.toBlob(blob => {
        if (blob && navigator.share && navigator.canShare?.({ files: [new File([blob], 'sbti.png', { type: 'image/png' })] })) {
          const file = new File([blob], 'sbti.png', { type: 'image/png' })
          navigator.share({ title: 'SBTI 人格测试', text: shareText, files: [file] }).catch(() => doShare())
        } else {
          doShare()
        }
      }, 'image/png')
    } catch {
      doShare()
    }
  })
}

function copyFallback(text) {
  navigator.clipboard?.writeText(text).then(() => {
    alert('结果已复制到剪贴板，快去分享吧！')
  }).catch(() => alert(text))
}

function wrapText(ctx, text, x, y, maxWidth, lineHeight) {
  const chars = text.split('')
  let line = ''
  for (const char of chars) {
    const test = line + char
    if (ctx.measureText(test).width > maxWidth && line) {
      ctx.fillText(line, x, y)
      y += lineHeight
      line = char
    } else {
      line = test
    }
  }
  if (line) ctx.fillText(line, x, y)
}

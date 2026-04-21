import { storage, showPage } from './utils.js'

const STORAGE_KEY = 'sbti_progress'

export class Quiz {
  constructor(questions, dimensions, types, config) {
    this.questions = questions
    this.dimensions = dimensions
    this.types = types
    this.config = config
    this.currentIndex = 0
    this.answers = {}
    this.onFinish = null
    this._autoAdvanceTimer = null
    this._renderTimer = null

    this.$progress = document.getElementById('progress-fill')
    this.$progressText = document.getElementById('progress-text')
    this.$questionText = document.getElementById('question-text')
    this.$optionsList = document.getElementById('options-list')
    this.$prevBtn = document.getElementById('prev-btn')
    this.$nextBtn = document.getElementById('next-btn')

    this.$prevBtn.addEventListener('click', () => this.prev())
    this.$nextBtn.addEventListener('click', () => this.next())
  }

  start() {
    const saved = storage.get(STORAGE_KEY)
    if (saved && saved.answers && Object.keys(saved.answers).length > 0) {
      this.answers = saved.answers
      this.currentIndex = Math.min(saved.index ?? 0, this.questions.length - 1)
    }
    showPage('quiz-page')
    this.render()
  }

  render() {
    clearTimeout(this._renderTimer)
    const q = this.questions[this.currentIndex]
    const total = this.questions.length
    const pct = ((this.currentIndex + 1) / total) * 100

    this.$progress.style.width = `${pct}%`
    this.$progressText.textContent = `${this.currentIndex + 1} / ${total}`

    const wrap = this.$questionText.closest ? document.getElementById('question-wrap') : null
    const doRender = () => {
      this.$questionText.textContent = q.text
      this.$optionsList.innerHTML = ''
      for (const opt of q.options) {
        const btn = document.createElement('button')
        btn.className = 'option-card'
        btn.textContent = opt.label
        if (this.answers[q.id] === opt.value) btn.classList.add('selected')
        btn.addEventListener('click', () => this.select(q.id, opt.value, btn))
        this.$optionsList.appendChild(btn)
      }
      this.$prevBtn.disabled = this.currentIndex === 0
      this.$nextBtn.disabled = !this.answers[q.id]
      const isLast = this.currentIndex === this.questions.length - 1
      this.$nextBtn.textContent = isLast ? '查看结果' : '下一题'
      if (wrap) {
        wrap.style.opacity = '0'
        wrap.style.transform = 'translateY(8px)'
        requestAnimationFrame(() => {
          requestAnimationFrame(() => {
            wrap.style.transition = 'opacity 0.25s ease, transform 0.25s ease'
            wrap.style.opacity = '1'
            wrap.style.transform = 'translateY(0)'
          })
        })
      }
    }

    if (wrap && wrap.style.opacity !== '0') {
      wrap.style.transition = 'opacity 0.15s ease'
      wrap.style.opacity = '0'
      this._renderTimer = setTimeout(doRender, 150)
    } else {
      doRender()
    }
  }

  select(qId, value, btn) {
    this.answers[qId] = value
    this.$optionsList.querySelectorAll('.option-card').forEach(b => b.classList.remove('selected'))
    btn.classList.add('selected')
    this.$nextBtn.disabled = false
    storage.set(STORAGE_KEY, { answers: this.answers, index: this.currentIndex })

    clearTimeout(this._autoAdvanceTimer)
    this._autoAdvanceTimer = setTimeout(() => this.next(), 400)
  }

  next() {
    clearTimeout(this._autoAdvanceTimer)
    this._autoAdvanceTimer = null
    if (this.currentIndex < this.questions.length - 1) {
      this.currentIndex++
      this.render()
    } else {
      this.finish()
    }
  }

  prev() {
    clearTimeout(this._autoAdvanceTimer)
    this._autoAdvanceTimer = null
    if (this.currentIndex > 0) {
      this.currentIndex--
      this.render()
    }
  }

  finish() {
    clearTimeout(this._autoAdvanceTimer)
    this._autoAdvanceTimer = null
    if (this._finished) return
    this._finished = true
    storage.remove(STORAGE_KEY)
    showPage('loading-page')
    setTimeout(() => {
      if (this.onFinish) this.onFinish(this.answers)
    }, 1200)
  }
}

// 入口：加载数据并启动应用
import { loadJSON } from './utils.js'
import { Quiz } from './quiz.js'
import { showResult } from './result.js'

async function init() {
  const [questions, dimensions, types, config] = await Promise.all([
    loadJSON('./data/questions.json'),
    loadJSON('./data/dimensions.json'),
    loadJSON('./data/types.json'),
    loadJSON('./data/config.json'),
  ])

  const quiz = new Quiz(questions, dimensions, types, config)

  document.getElementById('start-btn').addEventListener('click', () => {
    quiz.start()
  })

  quiz.onFinish = (answers) => {
    showResult(answers, questions, dimensions, types, config)
  }
}

init().catch(console.error)

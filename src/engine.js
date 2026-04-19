function scoreToLevel(score) {
  if (score <= 3) return 'L'
  if (score === 4) return 'M'
  return 'H'
}

function parsePattern(patternStr) {
  return patternStr.replace(/-/g, '').split('')
}

function buildTypeVector(patternStr, vectorMapping) {
  return parsePattern(patternStr).map(l => vectorMapping[l])
}

function manhattanDistance(v1, v2) {
  return v1.reduce((sum, val, i) => sum + Math.abs(val - v2[i]), 0)
}

function calculateSimilarity(distance) {
  const maxDistance = 30
  return Math.round((1 - distance / maxDistance) * 100)
}

export function matchPersonality(answers, questions, types, config) {
  const { drinkTrigger, scoring, vectorMapping, dimensionOrder } = config

  // 1. DRUNK 优先检查
  if (answers[drinkTrigger.questionId] === drinkTrigger.triggerValue) {
    return {
      type: types.special.DRUNK,
      similarity: 100,
      dimScores: {},
      dimLevels: {},
      isDrunk: true,
    }
  }

  // 2. 按维度汇总得分（跳过 dim=null）
  const dimScores = {}
  for (const q of questions) {
    if (!q.dim) continue
    const val = answers[q.id] ?? 0
    dimScores[q.dim] = (dimScores[q.dim] ?? 0) + val
  }

  // 3. 转换为等级
  const dimLevels = {}
  for (const dim of dimensionOrder) {
    dimLevels[dim] = scoreToLevel(dimScores[dim] ?? 2)
  }

  // 4. 按 dimensionOrder 构建用户向量
  const userVector = dimensionOrder.map(dim => vectorMapping[dimLevels[dim]])

  // 5. 计算与所有标准类型的曼哈顿距离
  const ranked = types.standard.map(t => {
    const typeVector = buildTypeVector(t.pattern, vectorMapping)
    const distance = manhattanDistance(userVector, typeVector)
    return { type: t, distance, similarity: calculateSimilarity(distance) }
  })

  ranked.sort((a, b) => a.distance - b.distance)
  const best = ranked[0]

  // 6. GIGILORD 兜底
  if (best.similarity < scoring.fallbackThreshold) {
    return {
      type: types.special.GIGILORD,
      similarity: best.similarity,
      dimScores,
      dimLevels,
      isDrunk: false,
    }
  }

  return {
    type: best.type,
    similarity: best.similarity,
    dimScores,
    dimLevels,
    isDrunk: false,
  }
}

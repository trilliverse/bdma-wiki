import { range, steps, svg } from "./controls.js"

// 直边与二次曲线都在终点圆周处结束。弧长标签留出底色，避免被边穿过。
function network(title, height, nodes, edges) {
  let body = ""
  for (const { from, to, cost, color = "muted", bend = 0 } of edges) {
    const a = nodes[from], b = nodes[to]
    const cx = (a.x + b.x) / 2, cy = (a.y + b.y) / 2 + bend
    const angle = Math.atan2(b.y - cy, b.x - cx)
    const x = b.x - (b.radius + 2) * Math.cos(angle)
    const y = b.y - (b.radius + 2) * Math.sin(angle)
    body += `<g class="${color}">
      <path class="edge ${cost === 0 ? "virtual" : ""}" d="M${a.x} ${a.y} Q${cx} ${cy} ${x} ${y}"/>
      <path transform="translate(${x} ${y}) rotate(${angle * 180 / Math.PI})" d="M0 0L-11 -5V5Z"/>
    </g>`
    if (cost !== undefined) {
      const offset = Math.hypot(b.x - a.x, b.y - a.y) < 110 ? -16 : 0
      body += `<text class="edge-label ${color}" x="${cx}" y="${cy - bend / 2 + 6 + offset}">${cost}</text>`
    }
  }
  for (const [name, { x, y, radius, color, value }] of Object.entries(nodes)) {
    body += `<g class="vertex ${color}" transform="translate(${x} ${y})">
      <circle r="${radius}"/>
      <text y="${value === undefined ? 6 : -2}">${name}</text>
      ${value === undefined ? "" : `<text y="16" class="vertex-value">${value}</text>`}
    </g>`
  }
  return svg(500, height, title, `<g class="network">${body}</g>`)
}

export const pagerank = {
  controls: steps(80, "迭代次数") + range("d", "阻尼因子 d", 0, 1, 0.05, 0.85, 2),
  draw({ step, d }) {
    // 数组下标从 0 开始，链接目标沿用例 3.3 的网页编号。
    const links = [[2], [3, 4], [4, 5, 6], [1], [6], [1]]
    const positions = [[50, 135], [180, 42], [325, 42], [180, 135], [450, 135], [325, 230]]
    const n = links.length
    let score = Array(n).fill(1 / n)
    for (let k = 0; k < step; k++) {
      const next = Array(n).fill((1 - d) / n)
      links.forEach((targets, i) => {
        for (const j of targets) next[j - 1] += d * score[i] / targets.length
      })
      score = next
    }
    const nodes = {}
    let bars = ""
    positions.forEach(([x, y], i) => {
      const v = score[i]
      nodes[i + 1] = { x, y, radius: 10 + 45 * Math.sqrt(v), color: "blue" }
      bars += `<div>${i + 1}<span><i style="width:${v * 200}%"></i></span>${v.toFixed(4)}</div>`
    })
    const edges = links.flatMap((targets, i) => targets.map(to => ({ from: i + 1, to })))
    const graph = network("六个网页的链接关系，节点越大表示得分越高", 273, nodes, edges)
    return {
      plot: `<div class="model-rank">${graph}<div class="model-bars" aria-label="各网页得分">${bars}</div></div>`,
      caption: step === 0 ? "初始时每个网页的得分为 1/6．拖动迭代次数，观察网页 1 和 2 的得分．"
        : `第 ${step} 次迭代，网页 1 和 2 的得分分别为 ${score[0].toFixed(4)} 和 ${score[1].toFixed(4)}．${d === 1 ? "此时只沿链接访问．" : ""}`
    }
  }
}

export const dijkstra = {
  controls: steps(4, "已确定的顶点数"),
  draw({ step }) {
    const positions = { s: [53, 133], a: [250, 42], b: [250, 224], t: [447, 133] }
    const edges = [["s", "a", 5], ["s", "b", 2], ["b", "a", 1], ["a", "t", 2], ["b", "t", 6]]
      .map(([from, to, cost]) => ({ from, to, cost }))
    const distance = { s: 0, a: Infinity, b: Infinity, t: Infinity }
    const prev = {}, fixed = new Set()
    let caption = "圆内下方是从 s 出发的暂定距离．从起点开始，每次确定一个距离最小的顶点．"
    for (let k = 0; k < step; k++) {
      const [u] = Object.keys(distance).filter(v => !fixed.has(v)).sort((a, b) => distance[a] - distance[b])
      fixed.add(u)
      const changes = []
      for (const { from, to, cost } of edges) {
        if (from !== u || distance[u] + cost >= distance[to]) continue
        distance[to] = distance[u] + cost
        prev[to] = u
        changes.push(`d(${to}) = ${distance[u]} + ${cost} = ${distance[to]}`)
      }
      caption = `确定 ${u}，更新 ${changes.join("，")}．`
    }
    if (fixed.has("t")) {
      const route = ["t"]
      while (prev[route[0]]) route.unshift(prev[route[0]])
      caption = `沿前驱回溯，最短路线为 ${route.join(" → ")}，总费用为 ${distance.t}．`
    }
    const nodes = {}
    for (const [name, [x, y]] of Object.entries(positions)) {
      nodes[name] = { x, y, radius: 29, color: fixed.has(name) ? "teal" : "muted",
        value: Number.isFinite(distance[name]) ? distance[name] : "∞" }
    }
    for (const edge of edges) {
      if (prev[edge.to] === edge.from) edge.color = fixed.has(edge.to) ? "teal" : "blue"
    }
    return { plot: network("绿色为已确定的点，蓝色边表示暂定的最短路", 268, nodes, edges), caption }
  }
}

export const critical = {
  controls: steps(3, "计算阶段"),
  draw({ step }) {
    const positions = [[35, 148], [120, 41], [125, 148], [167, 257],
      [235, 107], [327, 235], [356, 107], [463, 161]]
    const edges = [[1, 2, 5], [1, 3, 10], [1, 4, 11], [2, 5, 4], [3, 4, 4],
      [3, 5, 0], [4, 6, 15], [5, 6, 21], [5, 7, 25], [5, 8, 35], [6, 7, 0],
      [6, 8, 20], [7, 8, 15]].map(([from, to, cost]) => ({ from, to, cost }))
    edges.find(e => e.from === 5 && e.to === 8).bend = -162

    // 事件编号已经按拓扑序排列，先正向取最大值，再反向取最小值。
    const early = { 1: 0 }
    for (let i = 2; i <= 8; i++) {
      early[i] = Math.max(...edges.filter(e => e.to === i).map(e => early[e.from] + e.cost))
    }
    const late = { 8: early[8] }
    for (let i = 7; i >= 1; i--) {
      late[i] = Math.min(...edges.filter(e => e.from === i).map(e => late[e.to] - e.cost))
    }
    const nodes = {}
    positions.forEach(([x, y], index) => {
      const i = index + 1
      const key = early[i] === late[i]
      nodes[i] = { x, y, radius: 25, color: step === 3 ? (key ? "orange" : "muted") : "blue",
        value: step === 1 ? early[i] : step === 2 ? late[i] : undefined }
    })
    for (const edge of edges) {
      if (step === 3 && late[edge.to] - early[edge.from] === edge.cost) edge.color = "orange"
    }
    const caption = [
      "弧上的数字为工期（天），虚线表示虚作业．从事件 1 开始顺推．",
      "顺推最早时间 E（圆内下方）．事件 6 要等两条入弧都完成，取 max(14 + 15, 10 + 21) = 31．",
      "逆推最迟时间 L（圆内下方）．从事件 8 的第 51 天往前推，事件 6 取 min(36 − 0, 51 − 20) = 31．",
      `关键路线 1 → 3 → 5 → 6 → 8 的工期为 ${early[8]} 天．虚作业 3 → 5 虽然不耗时，仍决定了作业的先后关系．`
    ][step]
    return { plot: network("八个事件的工程网络，虚线表示工期为零的作业", 296, nodes, edges), caption }
  }
}

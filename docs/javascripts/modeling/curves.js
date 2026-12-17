import { range, toggle, svg } from "./controls.js"

const points = (count, fn) => Array.from({ length: count }, (_, i) => fn(i))
const format = n => String(Number(n.toFixed(3)))

// 纵轴范围随数据变化，刻度间隔取便于阅读的数值。
function chart(xmin, xmax, ymin, ymax, xlabel, ylabel) {
  const dy = [0.25, 0.5, 1, 2, 5, 10, 20, 25, 50].find(v => (ymax - ymin) / v <= 5)
  const lo = Math.floor(ymin / dy)
  const hi = Math.ceil(ymax / dy)
  const x = u => 47 + 415 * (u - xmin) / (xmax - xmin)
  const y = v => 231 - 197 * (v / dy - lo) / (hi - lo)
  let body = `<text x="47" y="20">${ylabel}</text>`
  for (let i = lo; i <= hi; i++) {
    const v = y(i * dy)
    body += `<path class="${i === 0 ? "axis" : "grid"}" d="M47 ${v}H462"/>
      <text x="38" y="${v + 5}" text-anchor="end">${format(i * dy)}</text>`
  }
  for (let i = 0; i <= 4; i++) {
    const t = xmin + i * (xmax - xmin) / 4
    body += `<path class="grid" d="M${x(t)} 34V231"/>
      <text x="${x(t)}" y="254" text-anchor="middle">${format(t)}</text>`
  }
  body += `<text x="489" y="254" text-anchor="end">${xlabel}</text>`

  return {
    line(data, style) {
      const path = data.map(([u, v]) => `${x(u).toFixed(2)},${y(v).toFixed(2)}`).join(" ")
      body += `<polyline class="trace ${style}" points="${path}"/>`
    },
    dot(u, v, style) {
      body += `<circle class="dot ${style}" cx="${x(u)}" cy="${y(v)}" r="4.5"/>`
    },
    finish(title, series) {
      const legend = series.map(([label, style]) =>
        `<span class="${style}">${label}</span>`).join("")
      return svg(500, 269, title, body) + `<div class="model-key">${legend}</div>`
    }
  }
}

export const interpolation = {
  controls: range("x", "估计位置 x", 0, 2, 0.01, 1.5, 2),
  draw({ x }) {
    const g = chart(0, 2, 0, 5, "x", "估计值")
    const quadratic = u => 1 + u * u
    const piecewise = u => u <= 1 ? 1 + u : 3 * u - 1
    const fit = u => 2 * u + 2 / 3
    const data = [[0, 1], [1, 2], [2, 5]]
    g.line(data, "teal dashed")
    g.line([[0, fit(0)], [2, fit(2)]], "orange dotted")
    g.line(points(101, i => [i / 50, quadratic(i / 50)]), "blue")
    g.line([[x, 0], [x, 5]], "guide")
    for (const [u, v] of data) g.dot(u, v, "ink")
    g.dot(x, fit(x), "orange")
    g.dot(x, piecewise(x), "teal")
    g.dot(x, quadratic(x), "blue")
    const series = [
      [`二次插值 ${quadratic(x).toFixed(3)}`, "blue"],
      [`分段线性 ${piecewise(x).toFixed(3)}`, "teal dashed"],
      [`直线拟合 ${fit(x).toFixed(3)}`, "orange dotted"]
    ]
    return {
      plot: g.finish("二次曲线和折线通过三个观测点，拟合直线有残差", series),
      caption: Number.isInteger(x) ? "在观测点处，两种插值的结果相同，拟合直线仍有残差．"
        : `两种插值的估计值相差 ${Math.abs(quadratic(x) - piecewise(x)).toFixed(3)}．试将 x 移到 0、1 或 2．`
    }
  }
}

// 重心形式的拉格朗日插值。在节点处直接取函数值，避免分母为零。
function polynomial(nodes) {
  const weights = nodes.map(([u], i) =>
    1 / nodes.reduce((p, [v], j) => i === j ? p : p * (u - v), 1))
  return x => {
    let numerator = 0, denominator = 0
    for (const [i, [u, v]] of nodes.entries()) {
      if (Math.abs(x - u) < 1e-12) return v
      const w = weights[i] / (x - u)
      numerator += w * v
      denominator += w
    }
    return numerator / denominator
  }
}

export const runge = {
  controls: range("count", "节点数", 5, 15, 2, 11) + toggle("chebyshev", "切比雪夫极值点"),
  draw({ count, chebyshev }) {
    const f = x => 1 / (1 + 25 * x * x)
    const nodes = points(count, i => {
      const t = i / (count - 1)
      const x = chebyshev ? -Math.cos(Math.PI * t) : 2 * t - 1
      return [x, f(x)]
    })
    const p = polynomial(nodes)
    const xs = points(1001, i => i / 500 - 1)
    const ys = xs.map(p)
    const error = Math.max(...xs.map((x, i) => Math.abs(ys[i] - f(x))))
    const g = chart(-1, 1, Math.min(0, ...ys), Math.max(1, ...ys), "x", "函数值")
    g.line(xs.map(x => [x, f(x)]), "blue")
    g.line(xs.map((x, i) => [x, ys[i]]), "orange dashed")
    for (const [u, v] of nodes) g.dot(u, v, "ink")
    const kind = chebyshev ? "切比雪夫极值点" : "等距节点"
    return {
      plot: g.finish(`${count} 个${kind}上的插值曲线与原函数`,
        [["原函数", "blue"], [`${count - 1} 次插值多项式`, "orange dashed"]]),
      caption: `采用${kind}，在区间内等距取 1001 个点，最大绝对误差约为 ${error.toFixed(4)}．`
    }
  }
}

export const logistic = {
  controls: range("initial", "初始人口 P₀", 5, 200, 5, 10)
    + range("capacity", "环境容量 K", 40, 200, 10, 100)
    + range("rate", "增长率 r", 0.1, 1, 0.05, 0.25, 2)
    + toggle("exponential", "对比 Malthus 模型"),
  draw({ initial, capacity, rate, exponential }) {
    const K = capacity
    const p = t => K / (1 + (K / initial - 1) * Math.exp(-rate * t))
    const top = Math.max(K, initial) * 1.1
    const g = chart(0, 40, 0, top, "t", "人口 P(t)")
    const series = [["Logistic", "blue"], ["环境容量 K", "teal dashed"]]
    g.line([[0, K], [40, K]], "teal dashed")
    if (exponential) {
      const end = Math.min(40, Math.log(top / initial) / rate)
      g.line(points(101, i => {
        const t = end * i / 100
        return [t, initial * Math.exp(rate * t)]
      }), "orange dotted")
      series.push(["Malthus", "orange dotted"])
    }
    const t = initial < K / 2 ? Math.log(K / initial - 1) / rate : null
    let caption
    if (t !== null) {
      g.line([[0, K / 2], [t, K / 2], [t, 0]], "guide")
      caption = `t ≈ ${t.toFixed(2)} 时人口达到 ${K / 2}，增长速度最大，为 ${format(rate * K / 4)}．`
    } else if (initial < K) {
      caption = `初始人口已达到或超过 K/2，之后增长逐渐放缓，人口趋于 ${K}．`
    } else {
      caption = initial === K ? `初始人口等于环境容量，人口恒为 ${K}．`
        : `初始人口超过环境容量，人口逐渐减少并趋于 ${K}．`
    }
    g.line(points(401, i => [i / 10, p(i / 10)]), "blue")
    if (t !== null) g.dot(t, K / 2, "orange")
    return { plot: g.finish(caption, series), caption }
  }
}

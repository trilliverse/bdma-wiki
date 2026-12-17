import { interpolation, runge, logistic } from "./curves.js"
import { pagerank, dijkstra, critical } from "./networks.js"

const models = { interpolation, runge, logistic, pagerank, dijkstra, critical }

export function mount(root) {
  const { controls, draw } = models[root.dataset.model]
  const title = root.getAttribute("aria-label")
  root.classList.add("model-figure")
  root.innerHTML = `
    <div class="model-heading"><strong>${title}</strong>
      <button type="button" data-reset>重置</button>
    </div>
    <div class="model-controls">${controls}</div>
    <div class="model-plot"></div>
    <div class="model-caption" aria-live="polite" aria-atomic="true"></div>`

  const initial = {}
  for (const input of root.querySelectorAll("input")) {
    initial[input.name] = input.type === "checkbox" ? input.checked : input.valueAsNumber
  }
  const state = { ...initial }
  function render() {
    const { plot, caption } = draw(state)
    root.querySelector(".model-plot").innerHTML = plot
    root.querySelector(".model-caption").textContent = caption
    for (const input of root.querySelectorAll("input")) {
      const value = state[input.name]
      if (input.type === "checkbox") {
        input.checked = value
      } else {
        input.value = value
        input.nextElementSibling.textContent = Number(value).toFixed(input.dataset.decimals)
      }
    }
    for (const button of root.querySelectorAll("[data-step]")) {
      const range = root.querySelector('input[name="step"]')
      const next = state.step + Number(button.dataset.step)
      button.disabled = next < Number(range.min) || next > Number(range.max)
    }
  }

  root.addEventListener("input", ({ target }) => {
    if (target.type !== "range" && target.type !== "checkbox") return
    state[target.name] = target.type === "checkbox" ? target.checked : target.valueAsNumber
    render()
  })
  root.querySelector("[data-reset]").addEventListener("click", () => {
    Object.assign(state, initial)
    render()
  })
  for (const button of root.querySelectorAll("[data-step]")) {
    button.addEventListener("click", () => {
      state.step += Number(button.dataset.step)
      render()
    })
  }
  render()
}

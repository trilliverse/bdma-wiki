// 所有标签来自本地例题，数值控件使用原生键盘和触屏交互。
export function range(name, label, min, max, step, value, decimals = 0) {
  return `<label class="model-range">${label}
    <input type="range" name="${name}" min="${min}" max="${max}" step="${step}"
      value="${value}" aria-label="${label}" data-decimals="${decimals}">
    <span></span></label>`
}

export function toggle(name, label, checked = false) {
  return `<label><input type="checkbox" name="${name}" ${checked ? "checked" : ""}>${label}</label>`
}

export function steps(max, label) {
  return `<div class="model-steps">
    <button type="button" data-step="-1" aria-label="上一步">−</button>
    ${range("step", label, 0, max, 1, 0)}
    <button type="button" data-step="1" aria-label="下一步">+</button>
  </div>`
}

export function svg(width, height, description, body) {
  return `<svg viewBox="0 0 ${width} ${height}" role="img" aria-label="${description}">${body}</svg>`
}

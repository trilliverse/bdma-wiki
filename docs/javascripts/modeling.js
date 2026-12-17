// Material 即时导航会替换正文。只有包含演示图的页面才加载绘图代码。
document$.subscribe(async () => {
  const figures = document.querySelectorAll("[data-model]")
  if (!figures.length) return

  const { mount } = await import("./modeling/figures.js")
  for (const figure of figures) {
    if (!figure.isConnected || figure.childElementCount) continue
    mount(figure)
    // 首次打开页末的锚点时，浏览器可能已定位到尚无高度的占位元素。
    if (figure.matches(":target")) figure.scrollIntoView({ block: "start" })
  }
})

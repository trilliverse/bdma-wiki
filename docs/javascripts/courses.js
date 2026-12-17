// 课程名、方向和资料入口只维护在 courses.md，关闭脚本时仍是完整的课程列表。
document$.subscribe(() => {
  const index = document.querySelector(".course-index")
  if (!index || index.querySelector(".course-toggle")) return

  const notes = document.createElement("div")
  notes.className = "course-notes"
  const links = Array.from(index.querySelectorAll("li a"), a => a.cloneNode(true))
  const label = document.createElement("div")
  label.textContent = `已有资料 · ${links.length} 门`
  notes.append(label, ...links)
  // 桌面端两行、手机端三行，更多课程按需展开。
  const extra = links.slice(6)
  if (extra.length) {
    const more = document.createElement("button")
    more.type = "button"
    function showMore(open) {
      more.setAttribute("aria-expanded", String(open))
      more.textContent = open ? "收起" : `展开其余 ${extra.length} 门`
      for (const link of extra) link.hidden = !open
    }
    showMore(false)
    more.addEventListener("click", () => showMore(more.getAttribute("aria-expanded") !== "true"))
    label.append(more)
  }
  if (links.length) index.prepend(notes)

  const all = document.createElement("button")
  all.type = "button"
  const toolbar = index.querySelector(":scope > p")
  if (toolbar) toolbar.append(all)
  else index.querySelector("h2").before(all)
  const buttons = []
  const expanded = button => button.getAttribute("aria-expanded") === "true"
  function setOpen(button, open) {
    button.setAttribute("aria-expanded", String(open))
    const panel = document.getElementById(button.getAttribute("aria-controls"))
    // 支持 beforematch 的浏览器可以用页内查找定位到收起的课程。
    if (open) panel.removeAttribute("hidden")
    else panel.setAttribute("hidden", "until-found")
    all.textContent = buttons.every(expanded) ? "全部收起" : "全部展开"
  }

  for (const heading of index.querySelectorAll("h2")) {
    const intro = heading.querySelector("a:not(.headerlink)")
    const list = heading.nextElementSibling
    if (!intro || list?.tagName !== "UL") continue
    const panel = document.createElement("div")
    panel.className = "course-panel"
    panel.id = heading.id + "-courses"

    const topics = document.createElement("span")
    topics.className = "course-topics"
    topics.textContent = Array.from(list.querySelectorAll("strong"), el => el.textContent).join(" · ")

    const button = document.createElement("button")
    button.type = "button"
    button.className = "course-toggle"
    button.setAttribute("aria-controls", panel.id)
    const name = intro.textContent.trim()
    button.setAttribute("aria-label", name + "课程列表")
    const icon = intro.querySelector(".twemoji")
    if (icon) heading.prepend(icon)
    intro.className = "course-intro"
    intro.title = name + "简介"
    intro.setAttribute("aria-label", intro.title)
    heading.append(topics, button)
    heading.after(panel)
    panel.append(list)

    buttons.push(button)
    setOpen(button, false)
    button.addEventListener("click", () => setOpen(button, !expanded(button)))
    panel.addEventListener("beforematch", () => setOpen(button, true))
  }

  all.addEventListener("click", () => {
    const open = !buttons.every(expanded)
    for (const button of buttons) setOpen(button, open)
  })
  // 兼容从学科页跳转，以及收起后再次点击同一个目录锚点。
  for (const link of document.querySelectorAll(".md-nav--secondary a")) {
    link.addEventListener("click", () => revealCourseSection(link.hash))
  }
  revealCourseSection(location.hash)
})

function revealCourseSection(hash) {
  const button = document.getElementById(hash.slice(1))?.querySelector(".course-toggle")
  if (button?.getAttribute("aria-expanded") === "false") button.click()
}

window.addEventListener("hashchange", () => revealCourseSection(location.hash))

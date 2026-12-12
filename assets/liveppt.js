const byId = (id) => document.getElementById(id)
const draft = byId('draft')
const art = byId('slide')
let slides,
  page = 0,
  sample = true
for (let i = 0; i < 28; i++) {
  const leaf = document.createElementNS('http://www.w3.org/2000/svg', 'rect')
  for (const [k, v] of Object.entries({
    x: 220,
    y: 30,
    width: 143,
    height: 296,
    rx: 28,
    transform: 'rotate(' + i * 12.86 + ' 242 255)',
    fill: 'url(#fold)',
    stroke: '#a1341830',
  }))
    leaf.setAttribute(k, v)
  byId('fan').append(leaf)
}
function display() {
  const [title, ...body] = slides[page].split('\n')
  byId('slideTitle').textContent = title || ui.text('添加标题', 'Add a heading')
  byId('summary').textContent = body.join('\n').trim()
  byId('count').textContent = page + 1 + ' / ' + slides.length
  byId('edition').textContent = 'LIVE  /  ' + String(page + 1).padStart(2, '0')
  byId('prev').disabled = !page
  byId('next').disabled = page === slides.length - 1
  art.style.background = ['#c83918', '#253970', '#194e44'][page % 3]
  art.querySelector('svg').style.transform =
    'rotate(' + page * 40 + 'deg) scale(' + (1 - (page % 3) * 0.075) + ')'
  art.setAttribute('aria-label', ui.text('预览，方向键翻页', 'Preview, use arrow keys to navigate'))
}
function parse() {
  slides = draft.value
    .trim()
    .split(/^#{1,2}\s+/m)
    .map((x) => x.trim())
    .filter(Boolean)
  if (!slides.length) slides = ['']
  page = Math.min(page, slides.length - 1)
  display()
}
function localize() {
  if (sample)
    draft.value = ui.text(
      '# 日光档案\n一座城市的二十四小时\n\n## 清晨五点\n第一束光，落在屋顶。\n\n## 太阳下山后\n街灯把夜色分成小块。',
      '# Daylight\nA city in twenty-four hours\n\n## 5 AM\nThe first light hits the roofs.\n\n## After dusk\nStreetlights divide the night.',
    )
  parse()
}
draft.oninput = () => {
  sample = false
  page = Math.max(0, (draft.value.slice(0, draft.selectionStart).match(/^#{1,2}\s+/gm) || []).length - 1)
  parse()
}
byId('reset').onclick = () => {
  page = 0
  sample = true
  localize()
  draft.setSelectionRange(0, 0)
  draft.scrollTop = 0
}
function move(delta) {
  const trigger = document.activeElement
  page = Math.max(0, Math.min(slides.length - 1, page + delta))
  display()
  if (trigger === byId('prev') && trigger.disabled) byId('next').focus({ preventScroll: true })
  if (trigger === byId('next') && trigger.disabled) byId('prev').focus({ preventScroll: true })
}
byId('prev').onclick = () => move(-1)
byId('next').onclick = () => move(1)
art.onkeydown = (e) => {
  if (['ArrowRight', 'ArrowLeft'].includes(e.key)) {
    e.preventDefault()
    move(e.key === 'ArrowRight' ? 1 : -1)
  }
}
let swipe
art.ontouchstart = (e) => {
  swipe = e.touches.length === 1 ? e.touches[0] : null
}
art.ontouchcancel = () => { swipe = null }
art.ontouchend = (e) => {
  const end = e.changedTouches[0]
  const start = swipe
  swipe = null
  if (!start || start.identifier !== end.identifier) return
  const dx = end.clientX - start.clientX
  const dy = end.clientY - start.clientY
  if (Math.abs(dx) > Math.max(48, Math.abs(dy) * 1.25)) move(-Math.sign(dx))
}
document.addEventListener('localechange', localize)
localize()

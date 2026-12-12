// Language preferences belong to this project. Never add form fields to shared URLs.
const ui = (() => {
  const key = document.body.dataset.project + '.language'
  const selector = document.getElementById('language')
  const metadata = document.querySelector('meta[name=description]')
  const initialDescription = metadata.content
  const url = new URL(location.href)
  let stored
  try {
    stored = localStorage.getItem(key)
  } catch {}
  let english
  const text = (zh, en) => (english ? en : zh)
  const apply = (lang) => {
    english = lang === 'en'
    document.documentElement.lang = text('zh-CN', 'en')
    document.querySelectorAll('[data-en]').forEach((n) => {
      n.dataset.zh ??= n.textContent
      n.textContent = text(n.dataset.zh, n.dataset.en)
    })
    for (const el of document.querySelectorAll('[data-hint]')) {
      el.dataset.originalHint ??= el.placeholder
      el.placeholder = text(el.dataset.originalHint, el.dataset.hint)
    }
    selector.textContent = text('EN', '中文')
    selector.lang = text('en', 'zh-CN')
    selector.setAttribute('aria-label', text('EN · Switch to English', '中文 · 切换到中文'))
    metadata.content = text(initialDescription, metadata.dataset.description)
    document.dispatchEvent(new Event('localechange'))
  }
  const pref = [url.searchParams.get('lang'), stored].find((l) => l === 'en' || l === 'zh')
  apply(pref || (/^zh/i.test(navigator.language) ? 'zh' : 'en'))
  selector.addEventListener('click', () => {
    const lang = text('en', 'zh')
    try {
      localStorage.setItem(key, lang)
    } catch {}
    if (url.searchParams.has('lang')) {
      const next = new URL(location.href)
      next.searchParams.set('lang', lang)
      history.replaceState(null, '', next)
    }
    apply(lang)
  })
  const toast = document.getElementById('notice')
  let timer
  function notify(message) {
    toast.textContent = message
    toast.hidden = false
    clearTimeout(timer)
    timer = setTimeout(() => {
      toast.hidden = true
    }, 2600)
  }
  async function copy(value) {
    try {
      await navigator.clipboard.writeText(value)
      notify(text('已复制到剪贴板', 'Copied to clipboard'))
    } catch {
      const manual = document.getElementById('manualValue')
      manual.value = value
      document.getElementById('manual').showModal()
      manual.focus()
      manual.select()
    }
  }
  document.addEventListener('click', (event) => {
    const button = event.target.closest('[data-copy]')
    if (!button) return
    const id = button.dataset.copy
    const canonical = document.querySelector('link[rel=canonical]').href
    copy(id === '@share' ? canonical : document.getElementById(id).textContent.trim())
  })
  return {
    text,
    notify,
    copy,
    get english() {
      return english
    },
  }
})()

const navigation = document.querySelector('.mast nav')
if (navigation) {
  const toggle = document.createElement('button')
  toggle.id = 'menuToggle'
  navigation.id = 'siteLinks'
  toggle.setAttribute('aria-controls', navigation.id)
  toggle.setAttribute('aria-expanded', 'false')
  toggle.innerHTML =
    '<svg width="20" height="18" viewBox="0 0 20 18" aria-hidden="true"><path d="M1 3h18M1 9h18M1 15h18" stroke="currentColor" stroke-width="2"/></svg>'
  function labelMenu() {
    toggle.setAttribute('aria-label', ui.text('导航菜单', 'Navigation menu'))
  }
  function setMenu(open) {
    navigation.classList.toggle('open', open)
    toggle.setAttribute('aria-expanded', String(open))
  }
  toggle.onclick = () => setMenu(!navigation.classList.contains('open'))
  document.addEventListener('focusin', (event) => {
    if (navigation.classList.contains('open') && !toggle.contains(event.target) && !navigation.contains(event.target))
      setMenu(false)
  })
  document.addEventListener('click', (event) => {
    if (!toggle.contains(event.target)) setMenu(false)
  })
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && navigation.classList.contains('open')) {
      setMenu(false)
      toggle.focus()
    }
  })
  document.addEventListener('localechange', labelMenu)
  navigation.before(toggle)
  labelMenu()
}

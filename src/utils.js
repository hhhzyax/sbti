export async function loadJSON(url) {
  const res = await fetch(url)
  if (!res.ok) throw new Error(`Failed to load ${url}: ${res.status}`)
  return res.json()
}

export const storage = {
  get(key) {
    try { return JSON.parse(localStorage.getItem(key)) } catch { return null }
  },
  set(key, val) {
    try { localStorage.setItem(key, JSON.stringify(val)) } catch {}
  },
  remove(key) {
    try { localStorage.removeItem(key) } catch {}
  },
}

export function showPage(id) {
  const current = document.querySelector('.page.active')
  if (current) {
    current.style.opacity = '0'
    setTimeout(() => {
      current.classList.remove('active')
      current.style.opacity = ''
      _activate(id)
    }, 200)
  } else {
    _activate(id)
  }
}

function _activate(id) {
  const page = document.getElementById(id)
  page.style.opacity = '0'
  page.classList.add('active')
  window.scrollTo(0, 0)
  requestAnimationFrame(() => {
    requestAnimationFrame(() => { page.style.opacity = '' })
  })
}

const root = document.documentElement
const button = document.querySelector('#theme')

function setTheme(theme) {
  root.dataset.theme = theme
  button.setAttribute('aria-label', theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme')
  button.textContent = theme === 'dark' ? '☀' : '☾'
}

let saved = null
try { saved = localStorage.getItem('theme') } catch {}
setTheme(saved || (matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'))

button.addEventListener('click', () => {
  const next = root.dataset.theme === 'dark' ? 'light' : 'dark'
  setTheme(next)
  try { localStorage.setItem('theme', next) } catch {}
})

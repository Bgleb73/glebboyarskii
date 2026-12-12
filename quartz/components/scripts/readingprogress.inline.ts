const updateReadingProgress = () => {
  const bar = document.querySelector(".reading-progress-bar") as HTMLElement | null
  if (!bar) return

  const doc = document.documentElement
  if (doc.scrollHeight <= window.innerHeight + 4) {
    bar.style.width = "0%"
    return
  }

  const article = document.querySelector("article")
  let pct: number
  if (article) {
    // «Линия чтения» — середина экрана: 100%, когда конец статьи дошёл до неё
    const rect = article.getBoundingClientRect()
    pct = ((window.innerHeight * 0.5 - rect.top) / rect.height) * 100
  } else {
    pct = (window.scrollY / (doc.scrollHeight - window.innerHeight)) * 100
  }

  bar.style.width = Math.min(100, Math.max(0, pct)) + "%"
}

window.addEventListener("scroll", updateReadingProgress, { passive: true })
window.addEventListener("resize", updateReadingProgress)
document.addEventListener("nav", updateReadingProgress)
updateReadingProgress()

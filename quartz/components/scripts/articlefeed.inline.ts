document.addEventListener("nav", () => {
  const feed = document.querySelector(".article-feed") as HTMLElement | null
  if (!feed) return
  const grid = feed.querySelector(".feed-grid") as HTMLElement | null
  const btn = feed.querySelector(".feed-more") as HTMLButtonElement | null
  if (!grid || !btn) return
  const size = Number(feed.dataset.pageSize) || 16

  const cards = () => [...feed.querySelectorAll<HTMLElement>(".feed-card")]
  const columns = () =>
    getComputedStyle(grid).gridTemplateColumns.split(" ").filter(Boolean).length || 1

  // добираем видимые карточки до полного ряда
  const fit = () => {
    const all = cards()
    const shown = all.filter((c) => !c.hidden).length
    const cols = columns()
    const target = Math.min(all.length, Math.ceil(shown / cols) * cols)
    all.slice(0, target).forEach((c) => (c.hidden = false))
    btn.hidden = target >= all.length
  }

  const onClick = () => {
    const all = cards()
    const shown = all.filter((c) => !c.hidden).length
    const step = Math.ceil(size / columns()) * columns()
    all.slice(0, shown + step).forEach((c) => (c.hidden = false))
    fit()
  }

  fit()
  btn.addEventListener("click", onClick)
  window.addEventListener("resize", fit)
  window.addCleanup(() => {
    btn.removeEventListener("click", onClick)
    window.removeEventListener("resize", fit)
  })
})

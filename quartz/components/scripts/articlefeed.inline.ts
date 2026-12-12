document.addEventListener("nav", () => {
  const feed = document.querySelector(".article-feed") as HTMLElement | null
  if (!feed) return
  const size = Number(feed.dataset.pageSize) || 16
  const btn = feed.querySelector(".feed-more") as HTMLButtonElement | null
  if (!btn) return

  const onClick = () => {
    const hidden = [...feed.querySelectorAll<HTMLElement>(".feed-card[hidden]")]
    hidden.slice(0, size).forEach((el) => (el.hidden = false))
    if (hidden.length <= size) btn.hidden = true
  }

  btn.addEventListener("click", onClick)
  window.addCleanup(() => btn.removeEventListener("click", onClick))
})

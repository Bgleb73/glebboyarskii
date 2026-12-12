document.addEventListener("click", (e) => {
  const target = e.target as HTMLElement | null
  const btn = target?.closest?.(".top-nav-more") as HTMLElement | null
  if (!btn) return
  const dropdown = btn.closest(".top-nav-dropdown")
  if (!dropdown) return
  const expanded = dropdown.classList.toggle("expanded")
  btn.textContent = expanded ? (btn.dataset.less ?? "Свернуть") : (btn.dataset.more ?? "Показать ещё")
})

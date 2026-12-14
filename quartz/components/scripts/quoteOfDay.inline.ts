import { FullSlug, resolveRelative } from "../../util/path"
import { ContentDetails } from "../../plugins/emitters/contentIndex"

interface Quote {
  text: string
  slug: FullSlug
  title: string
}

const MIN_LEN = 80
const MAX_LEN = 220
const BAD = /https?:|www\.|@|\[\[|\*\*|\d{3,}|\.md\b/
const SKIP_SLUGS = new Set(["index", "uslugi"])

let pool: Quote[] | null = null

function decode(s: string): string {
  const t = document.createElement("textarea")
  t.innerHTML = s
  return t.value
}

function extract(text: string): string[] {
  const clean = decode(text).replace(/\s+/g, " ")
  const parts = clean.match(/[^.!?…]+[.!?…]+[»"”)]*/g) ?? []
  return parts
    .map((p) => p.trim())
    .filter(
      (s) =>
        s.length >= MIN_LEN &&
        s.length <= MAX_LEN &&
        /^[«"А-ЯЁA-Z]/.test(s) &&
        !BAD.test(s) &&
        !s.endsWith(":"),
    )
}

function buildPool(data: Record<string, ContentDetails>): Quote[] {
  const result: Quote[] = []
  for (const [slug, details] of Object.entries(data)) {
    if (SKIP_SLUGS.has(slug) || slug.startsWith("tags/")) continue
    for (const text of extract(details.content ?? "")) {
      result.push({ text, slug: slug as FullSlug, title: details.title })
    }
  }
  return result
}

document.addEventListener("nav", async (e: CustomEventMap["nav"]) => {
  const roots = document.querySelectorAll<HTMLElement>(".quote-of-day")
  if (roots.length === 0) return

  const data = await fetchData
  if (pool === null) pool = buildPool(data)
  if (pool.length === 0) return

  const currentSlug = e.detail.url
  let last = -1

  for (const root of roots) {
    const textEl = root.querySelector<HTMLElement>(".qod-text")
    const link = root.querySelector<HTMLAnchorElement>(".qod-source")
    const btn = root.querySelector<HTMLButtonElement>(".qod-more")
    if (!textEl || !link || !btn) continue

    const show = () => {
      let i = Math.floor(Math.random() * pool!.length)
      if (pool!.length > 1 && i === last) i = (i + 1) % pool!.length
      last = i
      const q = pool![i]
      textEl.textContent = q.text
      link.textContent = q.title
      link.href = resolveRelative(currentSlug, q.slug)
    }

    show()
    root.hidden = false
    btn.addEventListener("click", show)
    window.addCleanup(() => btn.removeEventListener("click", show))
  }
})

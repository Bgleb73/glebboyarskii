import { QuartzComponent, QuartzComponentConstructor, QuartzComponentProps } from "./types"
import { resolveRelative } from "../util/path"
import { Date } from "./Date"
import { classNames } from "../util/lang"
import style from "./styles/articleFeed.scss"
// @ts-ignore
import script from "./scripts/articlefeed.inline"

const PAGE_SIZE = 16

const time = (f: { dates?: { created?: any; modified?: any } }): number => {
  const d = f.dates?.created ?? f.dates?.modified
  return d ? d.getTime() : 0
}

const short = (s: string, n: number): string => {
  const t = (s ?? "").replace(/\s+/g, " ").trim()
  return t.length > n ? t.slice(0, n).trimEnd() + "…" : t
}

export default (() => {
  const ArticleFeed: QuartzComponent = ({
    allFiles,
    fileData,
    cfg,
    displayClass,
  }: QuartzComponentProps) => {
    const posts = allFiles
      .filter((f) => {
        const s = f.slug ?? ""
        return (
          s !== "index" && !s.endsWith("/index") && !s.startsWith("tags/") && !!f.frontmatter?.title
        )
      })
      .sort((a, b) => time(b) - time(a))

    return (
      <section class={classNames(displayClass, "article-feed")} data-page-size={PAGE_SIZE}>
        <h2 class="feed-title">Последние статьи</h2>
        <ul class="feed-grid">
          {posts.map((f, i) => {
            const slug = f.slug!
            const section = slug.includes("/") ? slug.split("/")[0] : ""
            const created = f.dates?.created ?? f.dates?.modified
            const minutes = f.readingTime?.minutes
            const tags = (f.frontmatter?.tags ?? []).slice(0, 3)
            return (
              <li class="feed-card" hidden={i >= PAGE_SIZE}>
                <div class="feed-meta">
                  {created && <Date date={created} locale={cfg.locale} />}
                  {minutes ? <span class="feed-read">{Math.ceil(minutes)} мин</span> : null}
                  {section && <span class="feed-section">{section}</span>}
                </div>
                <h3 class="feed-name">
                  <a href={resolveRelative(fileData.slug!, slug)} class="internal" data-no-popover="true">
                    {f.frontmatter?.title}
                  </a>
                </h3>
                {f.description && <p class="feed-desc">{short(f.description, 160)}</p>}
                {tags.length > 0 && (
                  <div class="feed-tags">
                    {tags.map((t: string) => (
                      <span class="feed-tag">#{t}</span>
                    ))}
                  </div>
                )}
              </li>
            )
          })}
        </ul>
        <button class="feed-more" type="button" hidden={posts.length <= PAGE_SIZE}>
          Показать ещё
        </button>
      </section>
    )
  }

  ArticleFeed.css = style
  ArticleFeed.afterDOMLoaded = script
  return ArticleFeed
}) satisfies QuartzComponentConstructor

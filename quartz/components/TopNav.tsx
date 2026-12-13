import { QuartzComponent, QuartzComponentConstructor, QuartzComponentProps } from "./types"
import { FullSlug, resolveRelative, simplifySlug } from "../util/path"
import { trieFromAllFiles } from "../util/ctx"
import { classNames } from "../util/lang"
import style from "./styles/topNav.scss"
// @ts-ignore
import script from "./scripts/topnav.inline"

type TrieNode = ReturnType<typeof trieFromAllFiles>

interface Options {
  exclude: string[]
  visibleLimit: number
}

const defaultOptions: Options = {
  exclude: ["tags", "Вложенные-файлы"],
  visibleLimit: 10,
}

const byName = (a: TrieNode, b: TrieNode) =>
  a.displayName.localeCompare(b.displayName, "ru", { numeric: true, sensitivity: "base" })

export default ((userOpts?: Partial<Options>) => {
  const opts: Options = { ...defaultOptions, ...userOpts }

  const TopNav: QuartzComponent = ({
    fileData,
    allFiles,
    ctx,
    displayClass,
  }: QuartzComponentProps) => {
    const trie = (ctx.trie ??= trieFromAllFiles(allFiles))
    const href = (node: TrieNode) => resolveRelative(fileData.slug!, simplifySlug(node.slug))

    const sections = trie.children
      .filter((c) => c.isFolder && !opts.exclude.includes(c.slugSegment))
      .sort(byName)

    return (
      <nav class={classNames(displayClass, "top-nav")} aria-label="Главное меню">
        <ul class="top-nav-list">
          <li class="top-nav-item">
            <a class="top-nav-link" href={resolveRelative(fileData.slug!, "uslugi" as FullSlug)}>
              Обо мне
            </a>
          </li>
          {sections.map((section) => {
            const subfolders = section.children.filter((c) => c.isFolder).sort(byName)
            const notes = section.children.filter((c) => !c.isFolder).sort(byName)
            const items = [
              ...subfolders.map((node) => ({ node, isFolder: true })),
              ...notes.map((node) => ({ node, isFolder: false })),
            ]
            const extra = items.length - opts.visibleLimit

            return (
              <li class="top-nav-item">
                <a class="top-nav-link" href={href(section)}>
                  {section.displayName}
                </a>
                {items.length > 0 && (
                  <div class="top-nav-dropdown">
                    <div class="top-nav-box">
                      <ul class="top-nav-panel">
                        {items.map((item, i) => (
                          <li
                            class={`${i >= opts.visibleLimit ? "extra" : ""} ${item.isFolder ? "is-folder" : ""}`}
                          >
                            <a href={href(item.node)} title={item.node.displayName}>
                              {item.node.displayName}
                            </a>
                          </li>
                        ))}
                      </ul>
                      {extra > 0 && (
                        <button
                          type="button"
                          class="top-nav-more"
                          data-more={`Показать ещё (${extra})`}
                          data-less="Свернуть"
                        >
                          {`Показать ещё (${extra})`}
                        </button>
                      )}
                      <a class="top-nav-all" href={href(section)}>
                        Весь раздел →
                      </a>
                    </div>
                  </div>
                )}
              </li>
            )
          })}
        </ul>
      </nav>
    )
  }

  TopNav.css = style
  TopNav.afterDOMLoaded = script
  return TopNav
}) satisfies QuartzComponentConstructor

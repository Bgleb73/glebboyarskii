import { QuartzComponent, QuartzComponentConstructor, QuartzComponentProps } from "./types"
import { resolveRelative, simplifySlug } from "../util/path"
import { trieFromAllFiles } from "../util/ctx"
import { classNames } from "../util/lang"
import style from "./styles/topNav.scss"

type TrieNode = ReturnType<typeof trieFromAllFiles>

interface Options {
  title: string
  exclude: string[]
}

const defaultOptions: Options = {
  title: "Заметки",
  exclude: ["tags", "Вложенные-файлы"],
}

export default ((userOpts?: Partial<Options>) => {
  const opts: Options = { ...defaultOptions, ...userOpts }

  const TopNav: QuartzComponent = ({
    fileData,
    allFiles,
    ctx,
    displayClass,
  }: QuartzComponentProps) => {
    const trie = (ctx.trie ??= trieFromAllFiles(allFiles))

    const folders = (node: TrieNode): TrieNode[] =>
      node.children
        .filter((c) => c.isFolder && !opts.exclude.includes(c.slugSegment))
        .sort((a, b) =>
          a.displayName.localeCompare(b.displayName, "ru", { numeric: true, sensitivity: "base" }),
        )

    const href = (node: TrieNode) => resolveRelative(fileData.slug!, simplifySlug(node.slug))
    const sections = folders(trie)

    return (
      <nav class={classNames(displayClass, "top-nav")} aria-label="Главное меню">
        <ul class="top-nav-list">
          <li class="top-nav-item">
            <button type="button" class="top-nav-trigger" aria-haspopup="true">
              {opts.title}
              <span class="top-nav-caret"> ▾</span>
            </button>
            <div class="top-nav-dropdown">
              <div class="top-nav-panel">
                {sections.map((section) => (
                  <div class="top-nav-col">
                    <a class="top-nav-section" href={href(section)}>
                      {section.displayName}
                    </a>
                    <ul>
                      {folders(section).map((sub) => (
                        <li>
                          <a href={href(sub)}>{sub.displayName}</a>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>
          </li>
        </ul>
      </nav>
    )
  }

  TopNav.css = style
  return TopNav
}) satisfies QuartzComponentConstructor

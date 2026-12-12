import { PageLayout, SharedLayout } from "./quartz/cfg"
import * as Component from "./quartz/components"
import ContactFooter from "./quartz/components/ContactFooter"

// components shared across all pages
// Подвал: свой контактный блок (откат — вернуть Component.Footer из коммита a4c43a0)
export const sharedPageComponents: SharedLayout = {
  head: Component.Head(),
  header: [],
  afterBody: [],
  footer: ContactFooter(),
}

// Левое меню: только разделы (папки). Статьи открываются через страницу раздела и поиск.
// filterFn сериализуется и выполняется в браузере, поэтому не использует внешние переменные.
const sectionsExplorer = () =>
  Component.Explorer({
    title: "Разделы",
    folderClickBehavior: "link",
    folderDefaultState: "collapsed",
    useSavedState: false,
    filterFn: (node) =>
      node.isFolder &&
      node.slugSegment !== "tags" &&
      node.slugSegment !== "Вложенные-файлы" &&
      node.displayName !== "Вложенные файлы",
  })

// Блок «Недавние заметки» под меню (только на десктопе)
const recentNotes = () =>
  Component.DesktopOnly(
    Component.RecentNotes({
      title: "Недавние заметки",
      limit: 5,
      showTags: false,
      filter: (f) =>
        f.slug !== "index" && !f.slug?.startsWith("tags/") && !f.slug?.endsWith("/index"),
    }),
  )

// components for pages that display a single page (e.g. a single note)
export const defaultContentPageLayout: PageLayout = {
  beforeBody: [
    Component.ConditionalRender({
      component: Component.Breadcrumbs(),
      condition: (page) => page.fileData.slug !== "index",
    }),
    Component.ArticleTitle(),
    Component.ContentMeta(),
    Component.TagList(),
  ],
  left: [
    Component.PageTitle(),
    Component.MobileOnly(Component.Spacer()),
    Component.Flex({
      components: [
        {
          Component: Component.Search(),
          grow: true,
        },
        { Component: Component.Darkmode() },
      ],
    }),
    sectionsExplorer(),
    recentNotes(),
  ],
  right: [
    Component.Graph(),
    Component.DesktopOnly(Component.TableOfContents()),
    Component.Backlinks(),
  ],
}

// components for pages that display lists of pages  (e.g. tags or folders)
export const defaultListPageLayout: PageLayout = {
  beforeBody: [Component.Breadcrumbs(), Component.ArticleTitle(), Component.ContentMeta()],
  left: [
    Component.PageTitle(),
    Component.MobileOnly(Component.Spacer()),
    Component.Flex({
      components: [
        {
          Component: Component.Search(),
          grow: true,
        },
        { Component: Component.Darkmode() },
      ],
    }),
    sectionsExplorer(),
    recentNotes(),
  ],
  right: [],
}

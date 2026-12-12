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

// Левое меню-каталог: дерево разделов и статей всегда слева
const catalog = () =>
  Component.Explorer({
    title: "Каталог",
    folderClickBehavior: "link",
    folderDefaultState: "collapsed",
  })

// Хлебные крошки: первый пункт «Главная» вместо Home
const breadcrumbs = () => Component.Breadcrumbs({ rootName: "Главная" })

// components for pages that display a single page (e.g. a single note)
export const defaultContentPageLayout: PageLayout = {
  beforeBody: [
    Component.ConditionalRender({
      component: breadcrumbs(),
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
    catalog(),
  ],
  // Граф убран (чтобы вернуть — добавить Component.Graph() первым элементом)
  right: [Component.DesktopOnly(Component.TableOfContents()), Component.Backlinks()],
}

// components for pages that display lists of pages  (e.g. tags or folders)
export const defaultListPageLayout: PageLayout = {
  beforeBody: [breadcrumbs(), Component.ArticleTitle(), Component.ContentMeta()],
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
    catalog(),
  ],
  right: [],
}

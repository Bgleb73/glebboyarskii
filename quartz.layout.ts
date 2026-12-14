import { PageLayout, SharedLayout } from "./quartz/cfg"
import * as Component from "./quartz/components"
import ContactFooter from "./quartz/components/ContactFooter"
import TopNav from "./quartz/components/TopNav"
import ReadingProgress from "./quartz/components/ReadingProgress"
import ArticleFeed from "./quartz/components/ArticleFeed"
import AboutMe from "./quartz/components/AboutMe"
import QuoteOfDay from "./quartz/components/QuoteOfDay"

// components shared across all pages
// Подвал: свой контактный блок (откат — вернуть Component.Footer из коммита a4c43a0)
// Верхнее меню на всю ширину (откат — убрать TopNav() из header и импорт; предыдущее состояние — коммит f0676f7)
// Индикатор прогресса чтения (откат — убрать ReadingProgress() из header и импорт; предыдущее состояние — коммит b59771d)
// Лента карточек на главной (откат — убрать ArticleFeed из afterBody и импорт; предыдущее состояние — коммит 351d614)
// Блок «Обо мне» на главной справа (откат — убрать AboutMe из right и импорт; предыдущее состояние — коммит 0ca6f4e)
// Цитата дня на главной под «Обо мне» (откат — убрать QuoteOfDay из right и импорт; предыдущее состояние — коммит baee5f5)
export const sharedPageComponents: SharedLayout = {
  head: Component.Head(),
  header: [TopNav(), ReadingProgress()],
  afterBody: [
    Component.ConditionalRender({
      component: ArticleFeed(),
      condition: (page) => page.fileData.slug === "index",
    }),
  ],
  footer: ContactFooter(),
}

// Левое меню-каталог: дерево разделов и статей всегда слева
// Страница «Обо мне» (uslugi) в каталоге не показывается: она есть в верхнем меню
const catalog = () =>
  Component.Explorer({
    title: "Каталог",
    folderClickBehavior: "link",
    folderDefaultState: "collapsed",
    filterFn: (node) => node.slugSegment !== "tags" && node.slugSegment !== "uslugi",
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
  right: [
    Component.ConditionalRender({
      component: AboutMe(),
      condition: (page) => page.fileData.slug === "index",
    }),
    Component.ConditionalRender({
      component: QuoteOfDay(),
      condition: (page) => page.fileData.slug === "index",
    }),
    Component.DesktopOnly(Component.TableOfContents()),
    Component.Backlinks(),
  ],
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

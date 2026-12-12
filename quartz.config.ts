import { QuartzConfig } from "./quartz/cfg"
import * as Plugin from "./quartz/plugins"

/**
 * Quartz 4 Configuration
 *
 * See https://quartz.jzhao.xyz/configuration for more information.
 */
const config: QuartzConfig = {
  configuration: {
    pageTitle: "Глеб Боярский - Цифровой сад",
    pageTitleSuffix: "",
    enableSPA: true,
    enablePopovers: true,
    analytics: {
      provider: "plausible",
    },
    locale: "ru-RU",
    baseUrl: "boiarskii.ru",
    ignorePatterns: ["private", "templates", ".obsidian"],
    defaultDateType: "modified",
    theme: {
      fontOrigin: "googleFonts",
      cdnCaching: true,
      typography: {
        header: "Exo 2",
        body: "Source Sans Pro",
        code: "JetBrains Mono",
      },
      colors: {
        // Светлая тема: мягкий «вечерний» лавандовый фон без белого (откат — значения из коммита 8fd57dc)
        lightMode: {
          light: "#e2deee",
          lightgray: "#cdc7e0",
          gray: "#8e88ab",
          darkgray: "#3a3560",
          dark: "#1a1732",
          secondary: "#006a7a",
          tertiary: "#a3138e",
          highlight: "rgba(0, 106, 122, 0.14)",
          textHighlight: "rgba(163, 19, 142, 0.22)",
        },
        darkMode: {
          light: "#0b0b14",
          lightgray: "#23213a",
          gray: "#5b5880",
          darkgray: "#c9c6e0",
          dark: "#f2f0ff",
          secondary: "#00f0ff",
          tertiary: "#ff2bd6",
          highlight: "rgba(0, 240, 255, 0.12)",
          textHighlight: "rgba(255, 43, 214, 0.35)",
        },
      },
      avatar: './static/IMG_9731.jpg', 
    },
  },
  plugins: {
    transformers: [
      Plugin.FrontMatter(),
      Plugin.CreatedModifiedDate({
        priority: ["frontmatter", "git", "filesystem"],
      }),
      Plugin.SyntaxHighlighting({
        theme: {
          light: "github-light",
          dark: "github-dark",
        },
        keepBackground: false,
      }),
      Plugin.ObsidianFlavoredMarkdown({ enableInHtmlEmbed: false }),
      Plugin.GitHubFlavoredMarkdown(),
      Plugin.TableOfContents(),
      Plugin.CrawlLinks({ markdownLinkResolution: "shortest" }),
      Plugin.Description(),
      Plugin.Latex({ renderEngine: "katex" }),
    ],
    filters: [Plugin.RemoveDrafts()],
    emitters: [
      Plugin.AliasRedirects(),
      Plugin.ComponentResources(),
      Plugin.ContentPage(),
      Plugin.FolderPage(),
      Plugin.TagPage(),
      Plugin.ContentIndex({
        enableSiteMap: true,
        enableRSS: true,
      }),
      Plugin.Assets(),
      Plugin.Static(),
      Plugin.NotFoundPage(),
      // Comment out CustomOgImages to speed up build time
      Plugin.CustomOgImages(),
    ],
  },
}

export default config

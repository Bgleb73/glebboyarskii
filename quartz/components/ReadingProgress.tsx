import { QuartzComponent, QuartzComponentConstructor } from "./types"
import style from "./styles/readingProgress.scss"
// @ts-ignore
import script from "./scripts/readingprogress.inline"

export default (() => {
  const ReadingProgress: QuartzComponent = () => {
    return (
      <div class="reading-progress" aria-hidden="true">
        <div class="reading-progress-bar"></div>
      </div>
    )
  }

  ReadingProgress.css = style
  ReadingProgress.afterDOMLoaded = script
  return ReadingProgress
}) satisfies QuartzComponentConstructor

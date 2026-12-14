import { QuartzComponent, QuartzComponentConstructor, QuartzComponentProps } from "./types"
import { classNames } from "../util/lang"
import style from "./styles/quoteOfDay.scss"
// @ts-ignore
import script from "./scripts/quoteOfDay.inline"

export default (() => {
  const QuoteOfDay: QuartzComponent = ({ displayClass }: QuartzComponentProps) => {
    return (
      <div class={classNames(displayClass, "quote-of-day")} hidden>
        <h3>Цитата дня</h3>
        <blockquote class="qod-text"></blockquote>
        <a class="qod-source internal" href="#"></a>
        <button type="button" class="qod-more">
          Ещё цитата
        </button>
      </div>
    )
  }

  QuoteOfDay.css = style
  QuoteOfDay.afterDOMLoaded = script
  return QuoteOfDay
}) satisfies QuartzComponentConstructor

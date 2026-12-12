import { QuartzComponent, QuartzComponentConstructor } from "./types"
import style from "./styles/aboutMe.scss"

export default (() => {
  const AboutMe: QuartzComponent = () => {
    return (
      <div class="about-me">
        <h3>Обо мне</h3>
        <p class="about-name">Боярский Глеб Юрьевич</p>
        <p class="about-text">
          Веб-аналитик и директолог с 2016 года. Настраиваю Яндекс Директ и таргет, строю
          дашборды в Power BI и DataLens.
        </p>
        <ul class="about-links">
          <li>
            <a href="https://t.me/GlebBoyarskii" target="_blank" rel="noopener noreferrer">
              Telegram
            </a>
          </li>
          <li>
            <a href="https://vk.com/gleb_boyarsky" target="_blank" rel="noopener noreferrer">
              VK
            </a>
          </li>
        </ul>
      </div>
    )
  }

  AboutMe.css = style
  return AboutMe
}) satisfies QuartzComponentConstructor

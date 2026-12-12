import { QuartzComponent, QuartzComponentConstructor } from "./types"

const ContactFooter: QuartzComponentConstructor = () => {
  const Footer: QuartzComponent = () => {
    return (
      <footer class="contact-footer">
        <p>
          Боярский Глеб Юрьевич{" "}
          <a href="https://t.me/GlebBoyarskii" target="_blank" rel="noopener noreferrer">
            @GlebBoyarskii
          </a>{" "}
          — Telegram |{" "}
          <a href="https://vk.com/gleb_boyarsky" target="_blank" rel="noopener noreferrer">
            VK
          </a>
        </p>
        <p>Обо мне:</p>
        <p>
          Настройка Яндекс Директ, Таргет, Google (Yandex) Tag Manager, разработка Power BI и
          DataLens дашбордов, глубокая аналитика рекламных систем, комплексная веб-аналитика и
          performance-маркетинг и управление командами в интернет-маркетинге
        </p>
      </footer>
    )
  }

  return Footer
}

export default ContactFooter

import { QuartzComponent, QuartzComponentConstructor } from "./types"

const ContactFooter: QuartzComponentConstructor = () => {
  const Footer: QuartzComponent = () => {
    return (
      <footer class="contact-footer">
        <p>Веб-Аналитик</p>
        <p>Глеб Боярский</p>
        <p>
          <a href="https://vk.ru/gleb_boyarsky" target="_blank" rel="noopener noreferrer">
            ВК
          </a>
        </p>
      </footer>
    )
  }

  return Footer
}

export default ContactFooter

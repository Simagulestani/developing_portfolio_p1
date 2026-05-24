import '../styles/Footer.css'

function Footer() {
  return (
    <footer className='footer'>

      <div>
        <a href='https://github.com'>GitHub</a>
        <a href='https://linkedin.com'>LinkedIn</a>
        <a href='https://twitter.com'>Twitter</a>
      </div>

      <p>
        © {new Date().getFullYear()} Sima Gulestani
      </p>

    </footer>
  )
}

export default Footer;
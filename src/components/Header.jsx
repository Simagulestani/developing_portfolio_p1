import '../styles/Header.css'

function Header({ name, message }) {

  return (
    <header className='header'>
      <h1>{name}</h1>
      <p>{message}</p>
      
    </header>
  )
}

export default Header;
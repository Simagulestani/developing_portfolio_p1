import { useState } from 'react'
import '../styles/About.css'

function About() {

  const [showMore, setShowMore] = useState(false)

  const hobbies = [
    'Coding',
    'Reading',
    'Traveling',
    'Designing'
  ]

  return (
    <section className='about'>

      <h2>About Me</h2>

      <p>
        I am a university student who wants to become a professional frontend developer.
      </p>
      {
        showMore && (
          <p>
            I enjoy building responsive websites and improving my React skills.
          </p>
        )
      }

      <button onClick={() => setShowMore(!showMore)}>
        {showMore ? 'Show Less' : 'Show More'}
      </button>

      <h3>My Hobbies</h3>

      <ul>
        {
          hobbies.map((hobby, index) => (
            <li key={index}>{hobby}</li>
          ))
        }
      </ul>

    </section>
  )
}

export default About;
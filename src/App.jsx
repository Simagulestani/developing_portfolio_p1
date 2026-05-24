import { useState } from 'react'

import Navbar from './components/Navbar'
import Header from './components/Header'
import Profile from './components/Profile'
import About from './components/About'
import Projects from './components/Projects'
import Footer from './components/Footer'

import profileImage from './assets/profile.jpeg'
import project1 from './assets/Project1.jpeg'
import project2 from './assets/Project2.avif'

function App() {

  // Theme State
  const [darkMode, setDarkMode] = useState(false)

  // Projects Data
  const projects = [
    {
      id: 1,
      name: 'Weather App',
      image: project1,
      description: 'A weather application that shows live weather updates.',
      link: 'https://github.com/yourname/weather-app',
      techStack: ['React', 'CSS', 'API'],
      featured: true
    },

    {
      id: 2,
      name: 'Student Management System',
      image: project2,
      description: 'A simple student management system built using React.',
      link: 'https://github.com/yourname/student-system',
      techStack: ['React', 'JavaScript', 'HTML'],
      featured: false
    }
  ]

  return (

    <div className={darkMode ? 'dark' : 'light'}>

      {/* Theme Toggle Button */}
      <button
        className='theme-btn'
        onClick={() => setDarkMode(!darkMode)}
      >
        {darkMode ? 'Light Mode' : 'Dark Mode'}
      </button>

      {/* Navbar */}
      <Navbar />

      {/* Header */}
      <Header
        name='Sima Gulestani'
        message='Welcome to my developer portfolio!'
      />

      {/* Profile */}
      <Profile
        image={profileImage}
        title='Frontend Developer Student'
        bio='I am passionate about web development and learning modern technologies.'
      />

      {/* About */}
      <About />

      {/* Projects */}
      <Projects projects={projects} />

      {/* Footer */}
      <Footer />

    </div>

  )
}

export default App
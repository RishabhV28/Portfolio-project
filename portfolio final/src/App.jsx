import Navbar from './Navbar'
import { useState } from 'react'
import './App.css'
import Hero from './Hero'
import Experience from './experience'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
     <Navbar />
      
      <Hero />
      <Experience />
    </>
  )
}

export default App

import { useState } from 'react'
import './App.css'
import Header from './components/Header.jsx'
import Showcase from './components/Showcase.jsx'
import Friends from './components/Friends.jsx'
import Return from './components/Return.jsx'
import Second from './components/Second.jsx'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <Header />
      <Showcase />
      <Friends />
      <Return />
      <Second />
    </>
  )
}

export default App

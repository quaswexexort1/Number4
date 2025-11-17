import { useState } from 'react'
import './App.css'
import Header from './all/Header/Header.jsx'
import UnderHeader from './all/UnderHeader/UnderHeader.jsx'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <Header/>
      <UnderHeader/>
    </>
  )
}

export default App

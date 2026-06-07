import { useState } from 'react'
import './App.css'
import Navbar from './components/Navbar'
import NewsBoard from './components/NewsBoard'
import Navbar2 from './components/Navbar2'
import SearchProvider from './context/SearchContext'

function App() {
  const [category,setCategory] = useState("general");
  return (
    <SearchProvider >
      <Navbar setCategory={setCategory}/>
      <NewsBoard category={category}/>
    </SearchProvider>
  )
}

export default App

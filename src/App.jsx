import React, { useState } from 'react'
import Button from "@mui/material/Button"
import Navbar from './components/Navbar'
import ResponsiveAppBar from './components/Navbar2'
import NewsBoard from './components/NewsBoard'

const App = () => {
  const [category,setCategory] = useState('general')
  const [searchType,setSearchType] = useState(null)
  const [query,setQuery] = useState('');

  return (
    <div clasName="App">
      <Navbar setCategory={setCategory}  setSearchType={setSearchType} setQuery={setQuery}/>
       <NewsBoard category={category} searchType={searchType} query={query} />
    </div>
  )
}

export default App

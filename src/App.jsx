import React, { useState } from 'react'
import Button from "@mui/material/Button"
import Navbar from './components/Navbar'
import ResponsiveAppBar from './components/Navbar2'
import NewsBoard from './components/NewsBoard'

const App = () => {
  const [category,setCategory] = useState('general')
  return (
    <div clasName="App">
      <Navbar setCategory={setCategory}/>
       <NewsBoard category={category}/>
    </div>
  )
}

export default App

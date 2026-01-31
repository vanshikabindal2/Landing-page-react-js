import React from 'react'
import Navbar from './component/Navbar'
import Hero from './component/hero/Hero'
import About from './component/about/About'
import Service from './component/servicess/Service'
import Gallery from './component/gallery/Gallery'
import Team from './component/team/Team'
import Contact from './component/Contact/Contact'



const App = () => {
  return (
    <div>
      <Navbar/>
      
      <Hero/>
      <About/>
      <Service/> 
      <Gallery/>
      <Team/>
      <Contact/>
         </div>
  )
}

export default App

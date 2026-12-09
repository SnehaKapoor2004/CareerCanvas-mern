import React from 'react'
import Banner from '../components/home/Banner.jsx'
import Hero from '../components/home/Hero.jsx'
import Testimonial from '../components/home/Testimonial.jsx'
import CallToAction from '../components/home/CallToAction.jsx' 
import Footer from '../components/Footer.jsx'


const Home = () => {
  return (
    <div>
        <Banner/>
        <Hero/>
        <Testimonial/>
        <CallToAction/> 
        <Footer/>
    </div>
  )
}

export default Home
import React from 'react'
import Navbar from '../components/landing/Navbar'
import LoginModal from '../components/LoginModal'
import Hero from '../components/landing/Hero'
import ProductSection from '../components/ProductSection'
import Footer from '../components/common/Footer'

function Landing() {
  return (
    <div>
        <Navbar/>
        {/* <LoginModal/> */}
        <Hero/>
        <ProductSection/>
        <Footer/>

    </div>
  )
}

export default Landing
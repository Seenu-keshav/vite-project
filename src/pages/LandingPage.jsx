import React from 'react'
import HeroSlider from '../components/HeroSlider'
import Gallery from '../components/Gallery'
import ChatApp from '../components/ChatApp'
import ContactUs from './ContactUs'

const LandingPage = () => {
    return (
        <div>

        <HeroSlider />
        <Gallery />
        <ChatApp />
        <ContactUs />
    </div>
    )
}

export default LandingPage

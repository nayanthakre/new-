import React from 'react'
import Header from '../component/Header'
import WelcomeSection from '../component/WelcomeSection'
import CTASection from '../component/CTASection'
import WelcomeSectionTwo from '../component/WelcomeSectionTwo'
import Testimonial from '../component/Testimonial'
import FeatureSection from '../component/FeatureSection'
import Footer from '../component/Footer'

function Home() {
  return (
    <>
     
      <WelcomeSection></WelcomeSection>
      <CTASection></CTASection>
      <WelcomeSectionTwo></WelcomeSectionTwo>
      <Testimonial></Testimonial>
      <FeatureSection></FeatureSection>
      <Footer></Footer>
    </>
  )
}

export default Home
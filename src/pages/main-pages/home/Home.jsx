import React from 'react';
import Main from '../../../components/main-components/main/Main';
import CommonQuestions from '../../../components/global-components/common-questions/CommonQuestions';
import { FeaturedListings } from '../../../components/main-components/featured-listings/featuredListings';
import PropertyOpionContainer from '../../../components/main-components/property-opion-container/PropertyOpionContainer';
import HeroSection from '../../../components/global-components/hero-section/HeroSection';
import ChooseUsSection from '../../../components/global-components/choose-us-section/ChooseUsSection';


 const Home = () => {
  return (
    <section className='home-section w-full flex flex-col items-center justify-center'>
        <Main />
        <HeroSection />
        <FeaturedListings />
        <PropertyOpionContainer />
        <ChooseUsSection />
        <CommonQuestions />
    </section>
  )
}
export default Home;

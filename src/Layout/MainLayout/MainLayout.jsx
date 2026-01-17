import React, { useContext } from 'react';
import Header from '../../components/Header/Header';
import Hero from '../../components/Hero/Hero';
import Services from '../../components/Services/Services';
import About from '../../components/About/About';
import Portfolio from '../../components/Portfolio/Portfolio';
import Footer from '../../components/Footer/Footer';
import BottomToTop from '../../components/BottomToTop/BottomToTop';
import Ideas from '../../components/Ideas/Ideas';
import Subscribe from '../../components/Subscribe/Subscribe';
import Contact from '../../components/Contact/Contact';

const MainLayout = () => {
    
    return (
        <>
            <Header></Header>
            <Hero></Hero>
            <About></About>
            <Portfolio></Portfolio>
            <Ideas></Ideas>
            <Services></Services>
            <Contact></Contact>
            <Subscribe></Subscribe>
            <Footer></Footer>
            <BottomToTop></BottomToTop>
        </>
    );
};

export default MainLayout;
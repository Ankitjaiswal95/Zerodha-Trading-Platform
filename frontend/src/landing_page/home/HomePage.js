import React from 'react';
import Hero from './Hero';
import Stats from './Stats';  
import Education from './Education';
import Pricing from './Pricing';
import Awards from './Awards';
import Navbar from '../Navbar';
import Footer from '../Footer';
import OpenAccount from '../OpenAccount';   



function HomePage() {
    return ( 
        <>
        <Hero />
        <Awards />
        <Stats />
         <Pricing />
        <Education />
        <OpenAccount />
       

       
        </>
     );
}

export default HomePage;
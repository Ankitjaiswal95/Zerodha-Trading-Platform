import React from 'react';
import { Link } from 'react-router-dom';

export default function Hero() {
    return (
    <div className='container p-5 mb-2'>
        <div className='row text-center' >
            <img src='media/homeHero.png'  alt='Home hero illustration' className ='mb-2' />
            <h1 className='mt-5'>
                Invest in everything
            </h1>
            <p>Start investing in stocks, mutual funds, and more with our platform</p>
            <Link to="/signup" className='p-2 btn btn-primary fs-5 mb-5' style={{width: "20%", margin: "0 auto" }}>Signup Now</Link>
            </div>
    </div> 
    );
}
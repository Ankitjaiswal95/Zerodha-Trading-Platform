import React from 'react';
import { Link } from 'react-router-dom';

export default function Stats() {
    return (
    <div className='container p-3'>
        <div className='row p-5'>
           <div className='col-6 p-5'>
           <h1 className='mb-5'> Trust with confidence</h1>
           
            <h4>Customer-first always</h4>
            <p className='text-muted'>That's why 1.6+ crore customers trust Zerodha with ~ ₹6 lakh crores of equity investments, making us India’s largest broker; contributing to 15% of daily retail exchange volumes in India.</p>
           
            <h4>No spam or gimmicks</h4>
            <p className='text-muted' >No gimmicks, spam, "gamification", or annoying push notifications. High quality apps that you use at your pace, the way you like.</p>
            <Link to='/about' style={{textDecoration: "none"}}>Our philosophies</Link>
           
            <h4>The Zerodha universe</h4>
            <p className='text-muted' >Not just an app, but a whole ecosystem. Our investments in 30+ fintech startups offer you tailored services specific to your needs.</p>

            <h4>Do better with money</h4>
            <p className='text-muted' >With initiatives like <Link to='/product' style={{textDecoration: "none"}}>Nudge</Link> and <Link to='/product' style={{textDecoration: "none"}}>Kill Switch</Link>, we don't just facilitate transactions, but actively help you do better with your money</p>

          </div>
        
           <div className='col-6' p-5>
           <img src='media/ecosystem.png' alt= "ecosystem logo" style={{width: "90%"}} />
           <div className='text-center p-5'>
            <Link to='/product' className='mx-5' style={{textDecoration: "none"}}>Explore our Products <i className="fa fa-long-arrow-right" aria-hidden="true"></i></Link>
         <a href='https://kite.zerodha.com/' style={{textDecoration: "none"}} target="_blank" rel="noreferrer noopener">Try Kite demo <i className="fa fa-long-arrow-right" aria-hidden="true"></i></a>
           </div>
           
           </div>
        </div> 
   
    </div> 
    );
}

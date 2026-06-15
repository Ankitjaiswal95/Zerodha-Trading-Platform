import React from 'react';
import { Link } from 'react-router-dom';

export default function Hero() {
    return (
     <div className="container p-5 ">
      <div className="row">
        <h3 className="fs-3 text-center mt-5 mb-3">
         Zerodha product 
        </h3>
        <p className='fs-5 text-center  mb-2'>Sleek, modern, and intuitive trading platforms</p>
        <p  className="fs-6 text-center mt-2 mb-5">Check out our <Link to="/product" style={{textDecoration: "none"}} >investment offerings <i className="fa fa-long-arrow-right" aria-hidden="true"></i> </Link></p>
        
      </div>
    </div>
    
    );
}
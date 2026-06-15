import React from 'react';
import { Link } from 'react-router-dom';

export default function Pricing() {
    return(
         <div className='container  p-5'>
            <div className='row'>
                <div className='col-4'>
                    <h2 className='mb-3' >Unbeatable pricing</h2>
                    <p className='text-muted' >We pioneered the concept of discount broking and price transparency in India. Flat fees and no hidden charges.</p>
                    <Link to='/pricing' style={{textDecoration: "none"}}> See pricing <i className="fa fa-long-arrow-right" aria-hidden="true"></i> </Link>
                </div>
                <div className='col-2'> </div>
                <div className='col-6'>
                    <div className='row text-center '>
                        <div className= 'col p-3 border '>
                            <h1 className='mb-3' >₹0</h1>
                            <p>Free equity delivery and<br/> direct mutual funds</p>
                        </div>
                        <div className= 'col p-3 border'>
                             <h1 className='mb-3'>₹20</h1>
                            <p>Intraday and F&O</p>
                        </div>
                        
                    </div>
                     </div>


            </div>
    
    </div> 
    );
}
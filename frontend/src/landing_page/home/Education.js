import React from 'react';

export default function Education() {
    return (
    <div className='container  p-5'>
            <div className='row'>
                <div className='col-4'>
                    <img src='media/education.svg'  alt='edulogo'/>

                </div>
                <div className='col-2'> </div>
                <div className='col-6 mt-5'>
                    <h2 className='mb-4'>Free and open market education</h2>
                    <p> Varsity, the largest online stock market education book in the world covering everything from the basics to advanced trading.</p>
                    <br/>
                    <a href='https://zerodha.com/varsity/'  style={{textDecoration: "none"}}>Varsity <i class="fa fa-long-arrow-right" aria-hidden="true"></i></a>
                        
                <p className='mt-4'>TradingQ&A, the most active trading and investment community in India for all your market related queries.</p>
                

                 <a href='https://tradingqna.com' mt-3 style={{textDecoration: "none"}}>TrandQ&A <i class="fa fa-long-arrow-right" aria-hidden="true"></i></a>
                    </div>
            </div>

    </div> 
    );
}
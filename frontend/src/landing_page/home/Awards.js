import React from 'react';

export default function Awards() {
    return (
    <div className='container '>
        <div className='row'>
            <div className='col-6 p-5 '>
                <img src='media/largestBroker.svg' alt='largestBroker'/> </div>

            <div className='col-6 p-5 mt-3 mb-3'>
                <h1> Largest Broker in India</h1>
                <p mb-5> 2+ million Zerodha clients contribute to over 15% of all retail order volumes in India daily by trading and investing </p>
                <div className='row '>
                    <div className='col-6 mb-4 mt-4'>
                        <ul>
                            <li>  
                                <p> Futures and Options</p>
                            </li>
                            <li>  
                                <p>Commodity derivatives</p>
                            </li>
                            <li>  <p>Currency derivatives</p> </li>
                        </ul>
                    </div>  
                         <div className='col-6 mt-4'>
                        <ul>
                            <li>  
                                <p> Stocks &IPOs</p>
                            </li>
                            <li>  
                                <p>Direct mutual funds</p>
                            </li>
                            <li> <p>Bond and Government Securities</p> </li>
                        </ul>
                    

                        </div>


                </div>
<img src='media/pressLogos.png' alt='Press logos' style= {{width: "90%"}} />
              
            </div>
  
        </div>
    </div> 
    );
}
import React from 'react';
import { Link } from 'react-router-dom';

export default function Team() {

    return ( 
      <div className="container p-5 border-top" >
        <h2 className=" text-center ">People  </h2>
        <div className="row mt-4" >

            <div className="col-6 p-7 mt-4 text-center">
              <img src='media/nithinkamath.jpg' alt='Nithin Kamath' style={{borderRadius:"100%" , width:"60%"}} />
              <h5 className="mt-3" >Nithin Kamath</h5>
              <p>Founder & CEO, Zerodha</p>

            </div>
            <div className="col-6 p-7 mt-5 fs-5 text-muted" style={{lineHeight: "1.8", fontSize:"1.1em"}}>
              <p>Nithin bootstrapped and founded Zerodha in 2010 to overcome the hurdles he faced during his decade long stint as a trader. Today, Zerodha has changed the landscape of the Indian broking industry. </p>

         <p>He is a member of the SEBI Secondary Market Advisory Committee (SMAC) and the Market Data Advisory Committee (MDAC).</p>

    <p>Playing basketball is his zen.</p>

    <p>Connect on <Link to="/" style={{textDecoration:"none"}}>Homepage</Link> / <a href="https://tradingqna.com" target="_blank" rel="noreferrer noopener" style={{textDecoration:"none"}}>TradingQnA</a> / <a href="https://twitter.com" target="_blank" rel="noreferrer noopener" style={{textDecoration:"none"}}>Twitter</a></p>

            
            </div>

            </div>
            <div className="col-6 p-5">
            
            </div>
    </div>
     );
}

import React from 'react';

export default function Hero () {
    return (
        <div className="container p-5 ">
      <div className="row">
        <h1 className=" fs-2 text-center mt-5 mb-3">
          Charges
        </h1>
        <p className=' fs-4 text-center text-muted mb-5'> List of all charges and taxes</p>
      </div>

        <div className="row ">
            <div className="col-4 p-5 mt-5">
                <img src='media/pricing0.svg' alt='pricing' />
                <h3 className='mt-4 mb-3'> Free equity delivery</h3>
                <p className='text-muted' style={{lineHeight: "1.8", fontSize:"1.1em"}}> All equity delivery investments (NSE, BSE), are absolutely free — ₹ 0 brokerage.</p>

            </div>
            <div className="col-4  mt-5 p-5">
                <img src='media/other-trades.svg' alt='pricing' />
                <h3 className='mt-4 mb-3'>Intraday and F&O trades</h3>
                <p className='text-muted' style={{lineHeight: "1.8", fontSize:"1.1em"}}> Flat ₹20 per executed order, irrespective of the trade size. No percentage-based brokerage, no hidden charges.</p>

            </div>
             <div className="col-4  mt-5 p-5">
             <img src='media/pricing0.svg' alt='pricing' />
                <h3 className='mt-4 mb-3 text-center'> Free direct MF</h3>
                <p className='text-muted' style={{lineHeight: "1.8", fontSize:"1.1em"}}> All direct mutual fund investments are absolutely free — ₹ 0 commissions & DP charges.</p>

            </div>
        </div>
    </div>
    );
}
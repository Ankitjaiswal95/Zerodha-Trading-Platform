import React from 'react';

export default function Universe () {
    return (
         <div className="container mt-5">
      <div className="row text-center">
        <h1>The Zerodha Universe</h1>
        <p>
          Extend your trading and investment experience even further with our
          partner platforms
        </p>

         <div className="col-4 p-3 mt-5">
          <img src="media/zerodhaFundhouse.png" className="w-50" alt="Zerodha Fundhouse" />
          <p className="text-small text-muted mt-2">Our asset management venture that is creating simple and transparent index funds to help you save for your goals.</p>
        </div>
        <div className="col-4 p-3 mt-5">
          <img src="media/streakLogo.png" className="w-50" alt="Streak logo" />
          <p className="text-small text-muted  fs-6" >Systematic trading platform that allows you to create and backtest strategies without coding.</p>
        </div>
        <div className="col-4 p-3 mt-5">
          <img src="media/smallcaseLogo.png" className="w-50" alt="Smallcase logo" />
          <p className="text-small text-muted">Thematic investment platform</p>
        </div>
        <div className="col-4 p-3 mt-5">
          <img src="media/sensibullLogo.svg" className="w-50" alt="Sensibull logo" />
          <p className="text-small text-muted">Thematic investment platform</p>
        </div>
        <div className="col-4 p-3 mt-5">
          <img src="media/dittoLogo.png" className="w-25" alt="Ditto logo" />
          <p className="text-small text-muted">Thematic investment platform</p>
        </div>
        <div className="col-4 p-3 mt-5">
          <img src="media/tijori.svg" className="w-25" alt="Tijori logo" />
          <p className="text-small text-muted">Thematic investment platform</p>
        </div> 
        <button
          className="p-2 btn btn-primary fs-5 mb-5"
          style={{ width: "20%", margin: "0 auto" }}
        >
          Signup Now
        </button>
      </div>
    </div>
        
    );
}

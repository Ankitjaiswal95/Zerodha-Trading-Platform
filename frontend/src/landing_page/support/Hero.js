import React from 'react';

export default function Hero() {
    return (
         <div className="container-fluid" id="supportHero">
      <div className="p-5 " id="supportWrapper">
        <h4>Support Portal</h4>
        <a href="">Track Tickets</a>
      </div>
      <div className="row p-5 m-3">
        <div className="col-6 p-3">
          <h1 className="fs-3">
            Search for an answer or browse help topics to create a ticket
          </h1>
          <input placeholder="Eg. how do I activate F&O" />
          <br />
          <a href=""  style={{ marginRight:15 , fontSize:15}}>Track account opening</a>
          <a href="" style={{ marginRight:15, fontSize:15}}>Track segment activation</a> 
          <a href=""style={{ marginRight:15 , fontSize:15}}>Intraday margins</a> <br/>
          <a href=""style={{ marginRight:15, fontSize:15}}>Kite user manual</a>
        </div>
        <div className="col-6 p-3">
          <h1 className="fs-3">Featured</h1>
          <ol>
            <li>
              <a href="" style={{ marginRight:10 , fontSize:15}}>Current Takeovers and Delisting - January 2024</a>
            </li>
            <li>
              <a href="" style={{ marginRight:10 , fontSize:15}}>Latest Intraday leverages - MIS & CO</a>
            </li>
          </ol>
        </div>
      </div>
    </div>
    );
}
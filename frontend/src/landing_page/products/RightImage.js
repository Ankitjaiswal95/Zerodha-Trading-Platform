import React from 'react';

export default function RightImage ({
     imageURL,
    productName,
    productDescription,
    learnMore,
}) {
    return (
           <div className="container mt-5">
      <div className="row">
        <div className="col-6 p-5 mt-5 display-flex flex-column justify-content-center">
          <h1>{productName}</h1>
          <p>{productDescription}</p>
          <div>
            <a href={learnMore} style={{marginLeft: "5px", textDecoration: "none"}}>Learn more <i className="fa fa-long-arrow-right" aria-hidden="true"></i> </a>
          </div>
        </div>
        <div className="col-6">
          <img src={imageURL} alt={productName} />
        </div>
      </div>
    </div>

       
    );
}

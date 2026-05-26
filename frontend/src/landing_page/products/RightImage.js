import React from 'react';

export default function RightImage ({
     imageURL,
    productName,
    productDescription,
    LearnMore,
}) {
    return (
           <div className="container mt-5">
      <div className="row">
        <div className="col-6 p-5 mt-5 display-flex flex-column justify-content-center">
          <h1>{productName}</h1>
          <p>{productDescription}</p>
          <div>
            <a href={LearnMore} style={{marginLeft: "5px", textDecoration: "none"}}>Learn more <i class="fa fa-long-arrow-right" aria-hidden="true"></i> </a>
          </div>
        </div>
        <div className="col-6">
          <img src={imageURL} />
        </div>
      </div>
    </div>

       
    );
}
import React from 'react';

export default function LeftImage({
    imageURL,
    productName,
    productDescription,
    tryDemo,
    learnMore,
    googlePlay,
    appStore,
 }) {
    return (
        <div className='container mt-5 border-top mb-5 p-5'> 
        <div className="row  ">
            <div className="col-6 mt-5 p-5 display-flex justify-content-center align-items-center">
                <img src={imageURL} alt={productName} />    
              
         </div>
            <div className="col-6  mt-5 p-5">
                <h3>{productName}</h3>
                <p className="text-muted" style={{lineHeight: "1.8", fontSize:"1.1em"}}>{productDescription} </p>
                <div>
                <a href={tryDemo} style={{textDecoration: "none"}}>Try demo <i className="fa fa-long-arrow-right" aria-hidden="true"></i> </a>
                <a href={learnMore} style={{marginLeft: "90px", textDecoration: "none"}}>Learn more<i className="fa fa-long-arrow-right" aria-hidden="true"></i> </a>
                   </div>
                   <div className='mt-3'>
                <a href={googlePlay}><img src="media/googlePlayBadge (1).svg" alt="Google Play" /></a>
                <a href={appStore} style={{marginLeft: "50px" }}><img src="media/appstore-badge.svg" alt="App Store" className="img-fluid"/></a>
             </div>
            </div>
            </div>
  </div>
       

    );
}

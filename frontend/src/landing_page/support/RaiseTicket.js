import React from 'react';
import { Link } from 'react-router-dom';

export default function RaiseTicket() {
    return ( 
          <div className="container">
      <div className="row p-5 mt-5 mb-5">
        <h1 className="fs-2">To create a ticket, select a relevant topic</h1>
        <div className="col-4 p-5 mt-2 mb-2">
          <h4 className="mb-3">
             Account Opening
          </h4>
          <Link to="/support" style={{ textDecoration: "none", lineHeight: "2.5" }}>
            Online Account Opening
          </Link>
          <br />
          <Link to="/support" style={{ textDecoration: "none", lineHeight: "2.5" }}>
            Offline Account Opening
          </Link>
          <br />
          <Link to="/support" style={{ textDecoration: "none", lineHeight: "2.5" }}>
            Company, Partnership and HUF Account
          </Link>
          <br />
          <Link to="/support" style={{ textDecoration: "none", lineHeight: "2.5" }}>
            Opening
          </Link>
          <br />
          <Link to="/support" style={{ textDecoration: "none", lineHeight: "2.5" }}>
            NRI Account Opening
          </Link>
          <br />
          <Link to="/support" style={{ textDecoration: "none", lineHeight: "2.5" }}>
            Charges at Zerodha
          </Link>
          <br />
          <Link to="/support" style={{ textDecoration: "none", lineHeight: "2.5" }}>
            Zerodha IDFC FIRST Bank 3-in-1 Account
          </Link>
          <br />
          <Link to="/support" style={{ textDecoration: "none", lineHeight: "2.5" }}>
            Getting Started
          </Link>
          <br />
        </div>
        <div className="col-4 p-5 mt-2 mb-2">
          <h4 className="mb-3">
            Your Zerodha Account
          </h4>
          <Link to="/support" style={{ textDecoration: "none", lineHeight: "2.5" }}>
           Login Credentials
          </Link>
          <br />
          <Link to="/support" style={{ textDecoration: "none", lineHeight: "2.5" }}>
            Account Modification and Segment Addition
          </Link>
          <br />
          <Link to="/support" style={{ textDecoration: "none", lineHeight: "2.5" }}>
            DP ID and bank details
          </Link>
          <br />
          <Link to="/support" style={{ textDecoration: "none", lineHeight: "2.5" }}>
            Your Profile
          </Link>
          <br />
          <Link to="/support" style={{ textDecoration: "none", lineHeight: "2.5" }}>
            Transfer and convertion of shares 
          </Link>
          <br />
        </div>
        <div className="col-4 p-5 mt-2 mb-2">
          <h4 className="mb-3">
             your Zerodha Account
          </h4>
          <Link to="/support" style={{ textDecoration: "none", lineHeight: "2.5" }}>
            Margin,product and Order types
          </Link>
          <br />
          <Link to="/support" style={{ textDecoration: "none", lineHeight: "2.5" }}>
            Kite Web and Mobole
          </Link>
          <br />
          <Link to="/support" style={{ textDecoration: "none", lineHeight: "2.5" }}>
            Trading FAQs
          </Link>
          <br />
          <Link to="/support" style={{ textDecoration: "none", lineHeight: "2.5" }}>
            Corporate Actions
          </Link>
          <br />
          <Link to="/support" style={{ textDecoration: "none", lineHeight: "2.5" }}>
           Sentinel
          </Link>
          <br />
          <Link to="/support" style={{ textDecoration: "none", lineHeight: "2.5" }}>
           Kite API
          </Link>
          <br />
          <Link to="/support" style={{ textDecoration: "none", lineHeight: "2.5" }}>
            Pi and other platform
          </Link>
          <br />
          <Link to="/support" style={{ textDecoration: "none", lineHeight: "2.5" }}>
            Stockreports+
          </Link>
          <br />
          <Link to="/support" style={{ textDecoration: "none", lineHeight: "2.5" }}>
            GTT
          </Link>
          <br />
        </div>
      </div>
    </div>
     );
}
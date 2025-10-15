import React from "react";
import './Header.css'
import link from '../assets/Link.png'
import phone from '../assets/phone.png'
import svg from '../assets/svg.png'
import every from '../assets/every.png'

const Header = () => {
  return (
    <header className="gaz">
      <div className="man">
        <img src= {link} alt="" />
        <h1 className="boy">
          Cross Payments <br /> made easy
        </h1>
        <h6 style={{fontWeight: '400'}}>
          We help individuals and businesses to securely send and receive money <br />
          globally, without the bank fees.
        </h6>
        <button className="bang">
          Create account <img src= {svg} alt="" height="20px" />
        </button>
        <img src= {every} alt="peeps" />
      </div>
      <div className="babe">
        <img src= {phone} alt="phone" height="600" width="auto" />
      </div>
    </header>
    
  );
}

export default Header
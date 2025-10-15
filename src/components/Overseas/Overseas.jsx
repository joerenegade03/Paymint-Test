import React from 'react'
import './Overseas.css'
import tick from '../assets/tick.png'
import svg from '../assets/svg.png'
import plane from '../assets/plane.png'

const Overseas = () => {
  return (

    <div id="weak">
      <div>
        <h6>Paymint App</h6>
        <h1 className="boy" style={{ color: "#002C15" }}>
          One app for all <br /> your overseas <br /> transfers
        </h1>
        <h4 style={{ color: "#454745", fontWeight: 400 }}>
          Send money on the go with the Paymint app. We <br />
          believe in keeping things simple, fast, and low-cost. <br />
          Just a few taps and your money can be on its way.
        </h4>
        <ul>
          <li><img src= {tick} alt="" />Streamlined digital transfers on the go.</li>
          <li><img src= {tick} alt="" />Check live exchange rates.</li>
          <li><img src= {tick} alt="" />Faster repeat transfers with just a few taps.</li>
        </ul>
        <button className="messi">
          Learn More <img src= {svg} alt="" height="20px" />
        </button>
      </div>
      <img src= {plane} alt="plane" height="650" width="auto" />
    </div>

  )
}

export default Overseas
import React from 'react'
import './Cards.css'
import tick from '../assets/tick.png'
import svg from '../assets/svg.png'
import atm from '../assets/ATM.png'


const Cards = () => {

  return (
    <div id="tough">
      <img src= {atm} alt="ATM card" height="550" width="auto" />
      <div>
        <h6>Paymint card</h6>
        <h1 className="boy">
          The Ultimate Card <br /> Experience Across <br /> Borders
        </h1>
        <h4>
          Enjoy the flexibility of a Paymint card. Spend anytime, <br />
          anywhere around the world.
        </h4>
        <ul>
          <li><img src= {tick} alt="" />Globally Accepted.</li>
          <li><img src= {tick} alt="" />Track Expenses</li>
          <li><img src= {tick} alt="" />No Minimum Balance</li>
        </ul>
        <button className="nemz">
          Learn More <img src= {svg} alt="" height="20px" />
        </button>
      </div>
    </div>

  )
}

export default Cards
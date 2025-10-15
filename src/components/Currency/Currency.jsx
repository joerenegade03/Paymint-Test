import React from 'react'
import './Currency.css'
import tick from '../assets/tick.png'
import svg from '../assets/svg.png'
import current from '../assets/currency.png'

const Currency = () => {
  return (
    <article className="dense">
      <div className="cow">
        <h6>Multi-currency account</h6>
      </div>
      <div className="benz">
        <div className="mix">
          <h1 className="boy" style={{ color: "#002C15" }}>
            One account for <br /> 35+ currencies <br /> around the world.
          </h1>
          <h5>
            Hold over 35 currencies and exchange to the currency <br />
            you need, when you need it.
          </h5>
          <ul>
            <li><img src= {tick} alt="" />One account, multiple currencies</li>
            <li><img src= {tick} alt="" />Regulated & secure</li>
            <li><img src= {tick} alt="" />Trade on your own terms</li>
          </ul>
          <button className="female">
            Learn More <img src= {svg} alt="" height="20px" />
          </button>
        </div>
        <div className="bro">
          <img src= {current} alt="" />
        </div>
      </div>
    </article>


  )
}

export default Currency
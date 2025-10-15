import React from 'react'
import './Navbar.css'
import main_logo from '../assets/logo.png'
import drop from '../assets/drop.png'

const Navbar = () => {
  return (
    <nav>
      <ol>
        <div className="jog">
          <li>
            <img src={main_logo} alt="paymint" height="35px" width="auto" />
          </li>
        </div>
        <div className="danger">
          <div className='down'>
            <li>Products <img src= {drop} alt="" />
              <div className='content'>
                <a href="#"className='huh'>boss</a>
                <a href="#"className='huh'>boss</a>
                <a href="#"className='huh'>boss</a>
                <a href="#"className='huh'>boss</a>
              </div>
              </li>
          </div>
          <div className='down'>
            <li className=''>Pages <img src= {drop} alt="" />
              <div className='content'>
                <a href="#"className='huh'>boss</a>
                <a href="#"className='huh'>boss</a>
                <a href="#"className='huh'>boss</a>
                <a href="#"className='huh'>boss</a>
              </div>
            </li>
          </div>
          <li>Pricing</li>
          <li>Company</li>
          <li>Resources</li>
        </div>
        <div>
          <li>
            <button className="typical">Register</button>
          </li>
        </div>
      </ol>
    </nav>
  )
}

export default Navbar
import React from 'react'
import './Zero.css'
import term from '../assets/term.png'
import svg from '../assets/svg.png'
import zero from '../assets/zero.png'

const Zero = () => {
  return (
    <div id='nah'>
        <div  className='rizz'>
            <div className='bing'>
                <h6 className='greed'>Limited-time offer</h6>
                <h1 className='boy'>Get a <span>Zero-fee</span>  on <br/>
                your first transfer</h1>
                <h4>Take advantage of a great introductory rate on your first <br/>
                transfer. Register now to get started!</h4>
                <h6 className='negro'><img src= {term} alt="" />Terms and disclosures applied</h6>
                <button class="grind">Register now <img src= {svg} alt="" height="20px" /></button>
            </div>
            <div className='tea'>
                <img src= {zero} alt=""/>
            </div>
        </div>
    </div>
  )
}

export default Zero
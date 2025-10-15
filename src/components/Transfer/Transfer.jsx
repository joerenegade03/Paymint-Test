import React from 'react'
import './Transfer.css'
import bolt from '../assets/bolt.png'
import globe from '../assets/globe.png'
import time from '../assets/time.png'


const Transfer = () => {
  return (
    <section id="mean">
        <h1>We are the best international <br/>
            money transfer provider</h1>
        <h5>Fast, flexible and secure international money transfers across the world.</h5>
        <ul class="beans">
            <div>
                <img src= {bolt} alt="" />
                <h4>Fast, reliable transfers</h4>
                <p>Get same-day transfers on most <br/>
                    major currencies.</p> 

            </div>
            <div>
                <img src= {globe} alt="" />
                <h4>Global coverage</h4>
                <p>Collect and pay like a local, hold <br/>
                    up to 35 currencies.</p>
            </div>
            <div>
                <img src= {time} alt="" />
                <h4>Bank-beating rates</h4>
                <p>Paymint exchange rate are <br/>
                    cheaper than bank.</p>
            </div>
        </ul>
    </section>

  )
}

export default Transfer
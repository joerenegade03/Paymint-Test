import React from 'react'
import './Contact.css'

const Contact = () => {
  return (
    <div id='bush'>
        <div className='guy'>
            <h3>Contact Us</h3>
            <h6>We'd love to hear more and discuss how we can <br />
            help your business. If you have any questions, <br />
            feel free to drop us a message here.</h6>
        </div>
        <div className='george'>
            <input type="text"  placeholder='First' style={{height: '3.125rem', width: '16rem'}}/> <input type="text" placeholder='Last' style={{height: '3.125rem', width: '16rem'}}/> <br />
            <input type="text" placeholder='Email' style={{height: '3.125rem', width: '35.75rem'}}/> <br />
            <input type="text" placeholder='Your Message' style={{height: '6.25rem', width: '35.75rem',}}/> <br />
            <button className='send'>send</button>
        </div>
    </div>
  )
}

export default Contact
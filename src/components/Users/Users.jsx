import React from 'react'
import './Users.css'
import smile from '../assets/smile.png'
import stars from '../assets/stars.png'


const Users = () => {
  return (
          <section id="cash">
            <h2 style={{ color: "#002C15", fontWeight: 600,}}>
              What Our Users Are Saying <br />
            </h2>
      
            <h5 style={{ color: "#454745", fontWeight: 400 }}>
              Organize your finances with WealthTrack. Follow your spending, save <br />
              prudently in an easy-to-navigate app.
            </h5>
      
            <div className='lazy'>
              <div className="greet">
                <span>
                  <img src= {smile} alt="smile icon" height="20px" style={{ width: "auto" }} />
                  <img src= {stars} alt="stars rating" height="20px" style={{ width: "auto" }} />
                </span>
      
                <h4 style={{ fontWeight: 500 }}>
                  “I've tried several finance apps, but 
                  Paymint is by far the best and incredibly
                  user-friendly.”
                </h4>
      
                <h5 style={{ fontWeight: 400, color: "#0A0A0A" }}>Sarah White</h5> <br />
                <h6 style={{ fontWeight: 400, color: "#505561" }}>Software Engineer</h6> <br />
              </div>
      
              <div className="greet">
                <span>
                  <img src= {smile} alt="smile icon" height="20px" style={{ width: "auto" }} />
                  <img src= {stars} alt="stars rating" height="20px" style={{ width: "auto" }} />
                </span>
      
                <h4 style={{ fontWeight: 500 }}>
                  “I've tried several finance apps, but 
                  Paymint is by far the best and incredibly
                  user-friendly.”
                </h4>
      
                <h5 style={{ fontWeight: 400, color: "#0A0A0A" }}>Sarah White</h5> <br />
                <h6 style={{ fontWeight: 400, color: "#505561" }}>Software Engineer</h6> <br />
              </div>
            </div>
          </section>

      
  )
}

export default Users
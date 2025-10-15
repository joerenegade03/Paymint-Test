import React from 'react'
import './Plans.css'
import mark from '../assets/mark.png'

const Plans = () => {
  return (
    
          <article id="think">
            <div>
              <h1 style={{ fontWeight: 600, fontFamily: "Inter, sans-serif" }}>
                Choose A Plan
              </h1>
              <h4 style={{ fontWeight: 400 }}>
                Created to Simplify Your Experience and Unlock the Advantages of <br />
                CloudPeak&apos;s Innovative Technologies
              </h4>
              <h6 style={{ fontWeight: 400, color: "#777E90" }}>Monthly</h6>
            </div>
      
            <div className="pool">
              
              <div className="nigga">
                <h3 style={{ fontWeight: 400 }}>Basic</h3>
                <h5 style={{ fontWeight: 400 }}>For solo designer</h5>
                <h2>19$</h2>
                <h5 style={{ fontWeight: 400 }}>per person, per month</h5>
                <ul>
                  <li><img src= {mark} alt="checkmark" /> Comprehensive Dashboard</li>
                  <li><img src= {mark} alt="checkmark" /> Basic Budgeting Tools</li>
                  <li><img src= {mark} alt="checkmark" /> Monthly Financial Reports</li>
                  <li><img src= {mark} alt="checkmark" /> 3 Financial Accounts</li>
                  <li><img src= {mark} alt="checkmark" /> Email Support</li>
                </ul>
                <button className="gyat">Get started free</button>
              </div>
      
              
              <div className="nigga">
                <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
                  <h3 style={{ fontWeight: 400 }}>Premium</h3>
                  <button className="bum">popular</button>
                </div>
                <h5 style={{ fontWeight: 400 }}>For solo designer</h5>
                <h2>39$</h2>
                <h5 style={{ fontWeight: 400 }}>per person, per month</h5>
                <ul>
                  <li><img src= {mark} alt="checkmark" /> Comprehensive Dashboard</li>
                  <li><img src= {mark} alt="checkmark" /> Basic Budgeting Tools</li>
                  <li><img src= {mark} alt="checkmark" /> Monthly Financial Reports</li>
                  <li><img src= {mark} alt="checkmark" /> 3 Financial Accounts</li>
                  <li><img src= {mark} alt="checkmark" /> Email Support</li>
                </ul>
                <button className="gyat">Get started free</button>
              </div>
      
            
              <div className="nigga">
                <h3 style={{ fontWeight: 400 }}>Basic</h3>
                <h5 style={{ fontWeight: 400 }}>For solo designer</h5>
                <h2>19$</h2>
                <h5 style={{ fontWeight: 400 }}>per person, per month</h5>
                <ul>
                  <li><img src= {mark} alt="checkmark" /> Comprehensive Dashboard</li>
                  <li><img src= {mark} alt="checkmark" /> Basic Budgeting Tools</li>
                  <li><img src= {mark} alt="checkmark" /> Monthly Financial Reports</li>
                  <li><img src= {mark} alt="checkmark" /> 3 Financial Accounts</li>
                  <li><img src= {mark} alt="checkmark" /> Email Support</li>
                </ul>
                <button className="gyat">Get started free</button>
              </div>
            </div>
          </article>

  )
}

export default Plans
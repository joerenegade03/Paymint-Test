import React from "react";
import "./Faq.css";
import svg from '../assets/svg.png'

const Faq = () => {
  return (
    <div id="love">
        <div className = 'hate'>
            <h6>Here to help</h6>

            <h1 className="boy"  style={{color: '#002C15'}}>
                Common <br/>
                questions
            </h1>
            <h4>Discover responses to common asked questions <br/>
            about our product and services.</h4>
            <button class="ororo">Learn More <img src= {svg} alt="" height="20px" /></button>
            
        </div>
        <div className="accordion accordion-flush" id="accordionFlushExample">
        {/* Item 1 */}
        <div className="accordion-item">
            <h2 className="accordion-header">
            <button
                className="accordion-button collapsed"
                type="button"
                data-bs-toggle="collapse"
                data-bs-target="#flush-collapseOne"
                aria-expanded="false"
                aria-controls="flush-collapseOne"
            >
                How do I register for a Paymint personal account?
            </button>
            </h2>
            <div
            id="flush-collapseOne"
            className="accordion-collapse collapse"
            data-bs-parent="#accordionFlushExample"
            >
            <div className="accordion-body">
                It's quick and simple to register for a Paymint account. <br />
                To get started opening a personal account, just click ‘Register’.
                Signing up is easy, we’ll just need some basic identification
                documents so that we can electronically verify your identity. This
                is to comply with standard regulatory requirements in each territory
                that we operate in.
            </div>
            </div>
        </div>

        {/* Item 2 */}
        <div className="accordion-item">
            <h2 className="accordion-header">
            <button
                className="accordion-button collapsed"
                type="button"
                data-bs-toggle="collapse"
                data-bs-target="#flush-collapseTwo"
                aria-expanded="false"
                aria-controls="flush-collapseTwo"
            >
                Is my money safe and secure?
            </button>
            </h2>
            <div
            id="flush-collapseTwo"
            className="accordion-collapse collapse"
            data-bs-parent="#accordionFlushExample"
            >
            <div className="accordion-body">
                It's quick and simple to register for a Paymint account. <br />
                To get started opening a personal account, just click ‘Register’.
                Signing up is easy, we’ll just need some basic identification
                documents so that we can electronically verify your identity. This
                is to comply with standard regulatory requirements in each territory
                that we operate in.
            </div>
            </div>
        </div>

        {/* Item 3 */}
        <div className="accordion-item">
            <h2 className="accordion-header">
            <button
                className="accordion-button collapsed"
                type="button"
                data-bs-toggle="collapse"
                data-bs-target="#flush-collapseThree"
                aria-expanded="false"
                aria-controls="flush-collapseThree"
            >
                How can I exchange currencies with Paymint?
            </button>
            </h2>
            <div
            id="flush-collapseThree"
            className="accordion-collapse collapse"
            data-bs-parent="#accordionFlushExample"
            >
            <div className="accordion-body">
                It's quick and simple to register for a Paymint account. <br />
                To get started opening a personal account, just click ‘Register’.
                Signing up is easy, we’ll just need some basic identification
                documents so that we can electronically verify your identity. This
                is to comply with standard regulatory requirements in each territory
                that we operate in.
            </div>
            </div>
        </div>
        </div>
    </div>
  );
};

export default Faq;

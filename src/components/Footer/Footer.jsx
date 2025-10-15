import React from "react";
import "./Footer.css";
import logo from "../assets/logo2.png";
import google from "../assets/google.png";
import apple from "../assets/apple.png";
import list from "../assets/List.png";

const Footer = () => {
  return (
    <div id="end">
      <div className="baka">
        <img src={logo} alt="" style={{ height: "1.875rem", width: "auto" }} />
        <div>
          <ul>
            <li className="bold">Products</li>
            <li>For Personal</li>
            <li>For Business</li>
            <li>Multi-Currency Account</li>
            <li>Paymint Card</li>
          </ul>
        </div>
        <div>
          <ul>
            <li className="bold">Company</li>
            <li>About us</li>
            <li>Customer Stories</li>
            <li>Press</li>
            <li>
              Careers <button className="bum">We're Hiring</button>
            </li>
            <li>Contact Us</li>
          </ul>
        </div>

        <div>
          <ul>
            <li className="bold">Resources</li>
            <li>Blog</li>
            <li>FAQ</li>
            <li>Help Centre</li>
            <li>Privacy Policies</li>
            <li>Terms of service</li>
          </ul>
        </div>

        <div>
          <ul>
            <li className="bold">Download App</li>
            <li>
              <img
                src={google}
                alt=""
                style={{ height: "2.5rem", width: "auto" }}
              />
            </li>
            <li>
              <img
                src={apple}
                alt=""
                style={{ height: "2.5rem", width: "auto" }}
              />
            </li>
          </ul>
        </div>
      </div>

      <div className="beever">
        <h6>Copyright © Paymint 2024.</h6>
        <div className="gains">
          <img src={list} alt="socials" />
        </div>
        <div className="dropdown">
          <button
            className="btn dropdown-toggle custom-dropdown-btn"
            type="button"
            data-bs-toggle="dropdown"
            aria-expanded="false"
          >
            English (EN)
          </button>

          <ul className="dropdown-menu">
            <li>
              <button className="dropdown-item" type="button">
                Spanish (ESP)
              </button>
            </li>
            <li>
              <button className="dropdown-item" type="button">
                Italian (ITA)
              </button>
            </li>
            <li>
              <button className="dropdown-item" type="button">
                German (GER)
              </button>
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
};

export default Footer;

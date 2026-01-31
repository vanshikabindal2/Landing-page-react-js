import React from 'react'
import './About.css'
import Navbar from '../Navbar'

const About = () => {
  return (
       <>
    <div className="about-container">

      <div className="about-image">
        <img
          src="https://images.unsplash.com/photo-1534665482403-a909d0d97c67"
          alt="about"
        />
      </div>

      <div className="about-content">
        <h1>ABOUT US</h1>
        <div className="underline"></div>

        <p>
          Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do
          eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut
          enim ad minim veniam, quis nostrud exercitation ullamco laboris.
          Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do
          eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut
          enim ad minim veniam, quis nostrud exercitation ullamco laboris.
        </p>

        <h3>Why Choose Us?</h3>

        <div className="features">
          <ul>
            <li>✔ Lorem ipsum dolor</li>
            <li>✔ Tempor incididunt</li>
            <li>✔ Incididunt ut labore</li>
            <li>✔ Lorem ipsum dolor</li>
          </ul>

          <ul>
            <li>✔ Aliquip ex ea commodo</li>
            <li>✔ Lorem ipsum dolor</li>
            <li>✔ Exercitation ullamco</li>
            <li>✔ Lorem ipsum dolor</li>
          </ul>
        </div>
      </div>

    </div>
    </>
  )
}

export default About

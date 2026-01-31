import React from "react";
import './service.css'
import { FaWordpress, FaShoppingCart, FaCloudDownloadAlt } from "react-icons/fa";

const Services = () => {
  return (
    <div className="services">
      <h2>OUR SERVICES</h2>
      <div className="line"></div>
      <p className="subtitle">
        Lorem ipsum dolor sit amet, consectetur adipiscing  elit duis sed dapibus leonec.
      </p>

      <div className="service-box">
        <div className="card">
          <div className="icon">
            <FaWordpress />
          </div>
          <h3>Lorem ipsum dolor</h3>
          <p>
            Lorem ipsum dolor sit amet, consectetur adipiscing <br /> elit. Duis sed
            dapibus leo nec ornare diam sedasd <br /> commodo nibh ante facilisis bibendum dolor <br /> feugiat.
          </p>
        </div>

        <div className="card">
          <div className="icon">
            <FaShoppingCart />
          </div>
          <h3>Consectetur adipiscing</h3>
          <p>
            Lorem ipsum dolor sit amet, consectetur adipiscing  <br />elit. Duis sed
            dapibus leo nec ornare diam sedasd <br /> commodo nibh ante facilisis.bibendum dolor <br /> feugiat.
          </p>
        </div>

        <div className="card">
          <div className="icon">
            <FaCloudDownloadAlt />
          </div>
          <h3>Lorem ipsum dolor</h3>
          <p>
            Lorem ipsum dolor sit amet, consectetur adipiscing <br /> elit. Duis sed
            dapibus leo nec ornare diam sedasd <br />commodo nibh ante facilisis.bibendum dolor <br /> feugiat.
          </p>
        </div>
      </div>






      <div className="service-box">
        <div className="card">
          <div className="icon">
            <FaWordpress />
          </div>
          <h3>Lorem ipsum dolor</h3>
          <p>
            Lorem ipsum dolor sit amet, consectetur adipiscing <br />elit. Duis sed
            dapibus leo nec ornare diam sedasd  <br />commodo nibh ante facilisis.bibendum dolor <br /> feugiat.
          </p>
        </div>

        <div className="card">
          <div className="icon">
            <FaShoppingCart />
          </div>
          <h3>Consectetur adipiscing</h3>
          <p>
            Lorem ipsum dolor sit amet, consectetur adipiscing <br /> elit. Duis sed
            dapibus leo nec ornare diam sedasd  <br />commodo nibh ante facilisis.bibendum dolor <br /> feugiat.
          </p>
        </div>

        <div className="card">
          <div className="icon">
            <FaCloudDownloadAlt />
          </div>
          <h3>Lorem ipsum dolor</h3>
          <p>
            Lorem ipsum dolor sit amet, consectetur adipiscing <br /> elit. Duis sed
            dapibus leo nec ornare diam sedasd <br /> commodo nibh ante facilisis.bibendum dolor <br /> feugiat.
          </p>
        </div>
      </div>
    </div>
  );
};

export default Services;

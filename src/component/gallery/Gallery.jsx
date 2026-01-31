import React from "react";
import "./gallery.css";

const Gallery = () => {
  return (
    <div className="gallery" id="gallery">
      <h2>Our Gallery</h2>
      <div className="linee"></div>
      <p className="subtitles">
        Lorem ipsum dolor sit amet, consectetur adipiscing elit duis sed dapibus leonec.
      </p>

      <div className="gallery-grid">
        <div className="gallery-item">
          <img src="https://images.unsplash.com/photo-1498050108023-c5249f4df085" />
          <div className="overlay">
            <h3>PROJECT TITLE</h3>
            <span>Project Title</span>
          </div>
        </div>

        <div className="gallery-item">
          <img src="https://images.unsplash.com/photo-1519389950473-47ba0277781c" />
          <div className="overlay">
            <h3>PROJECT TITLE</h3>
            <span>Project Title</span>
          </div>
        </div>

        <div className="gallery-item">
          <img src="https://images.unsplash.com/photo-1521737604893-d14cc237f11d" />
          <div className="overlay">
            <h3>PROJECT TITLE</h3>
            <span>Project Title</span>
          </div>
        </div>

        <div className="gallery-item">
          <img src="https://images.unsplash.com/photo-1519389950473-47ba0277781c" />
          <div className="overlay">
            <h3>PROJECT TITLE</h3>
            <span>Project Title</span>
          </div>
        </div>

        <div className="gallery-item">
          <img src="https://images.unsplash.com/photo-1519389950473-47ba0277781c" />
          <div className="overlay">
            <h3>PROJECT TITLE</h3>
            <span>Project Title</span>
          </div>
        </div>

        <div className="gallery-item">
          <img src="https://images.unsplash.com/photo-1519389950473-47ba0277781c" />
          <div className="overlay">
            <h3>PROJECT TITLE</h3>
            <span>Project Title</span>
          </div>
        </div>
        <div className="gallery-item">
          <img src="https://images.unsplash.com/photo-1519389950473-47ba0277781c" />
          <div className="overlay">
            <h3>PROJECT TITLE</h3>
            <span>Project Title</span>
          </div>
        </div>

        <div className="gallery-item">
          <img src="https://images.unsplash.com/photo-1519389950473-47ba0277781c" />
          <div className="overlay">
            <h3>PROJECT TITLE</h3>
            <span>Project Title</span>
          </div>
        </div>

        <div className="gallery-item">
          <img src="https://images.unsplash.com/photo-1519389950473-47ba0277781c" />
          <div className="overlay">
            <h3>PROJECT TITLE</h3>
            <span>Project Title</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Gallery;

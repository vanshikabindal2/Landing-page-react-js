import React from "react";
import "./Team.css";

const Team = () => {
  return (
    <div className="Team1">
      <h2>MEET THE TEAM</h2>
      <div className="line"></div>
      <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit.</p>

      <div className="Team2">

        <div className="team-card">
          <img src="https://images.unsplash.com/photo-1562788869-4ed32648eb72" />
          <div className="overlay">
            <h4>Vansh</h4>
            <p>Director</p>
          </div>
        </div>

        <div className="team-card">
          <img src="https://images.unsplash.com/photo-1500648767791-00dcc994a43e" />
          <div className="overlay">
            <h4>Mike</h4>
            <p>Senior Designer</p>
          </div>
        </div>

        <div className="team-card">
          <img src="https://images.unsplash.com/photo-1529626455594-4ff0802cfb7e" />
          <div className="overlay">
            <h4>Jane</h4>
            <p>Senior Designer</p>
          </div>
        </div>

      </div>
    </div>
  );
};

export default Team;
import React from "react";
import "./FeatureSection.css";

function FeatureSection() {
  return (
    <>
      <div className="feature-sec">
        <h1>Featured <br />Videos</h1>
        <iframe src="//www.youtube.com/embed/NTn7ay8BV7Y?feature=player_embedded&amp;wmode=transparent&amp;rel=0" allowfullscreen=""></iframe>
        <a href="">+View all</a>
      </div>
    </>
  );
}

export default FeatureSection;

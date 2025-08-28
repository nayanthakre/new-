import React from "react";
import "./VideoBackground.css";

function VideoBackground() {
  return (
    <>
      <div className="video-background">
        <iframe
          src="https://www.youtube.com/embed/DbVMaI2S1q8?autoplay=1&mute=1&controls=0&showinfo=0&rel=0&loop=1&playlist=DbVMaI2S1q8"
          frameBorder="0"
          allow="autoplay; fullscreen"
          title="Background Video"
        ></iframe>
      </div>
      <div className="video-overlay"></div> {/* black transparent overlay */}
    </>
  );
}

export default VideoBackground;

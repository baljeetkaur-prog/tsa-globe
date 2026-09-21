"use client";

import React, { useState } from "react";
import "./VideoSection.css";
import { FaPlay } from "react-icons/fa";

const VideoSection = () => {
  const [open, setOpen] = useState(false);

  return (
    <section
      className="videosec"
      style={{ backgroundImage: "url('/images/videobg.jpeg')" }}
    >
      <div className="videosec-container">

        {/* PLAY BUTTON AREA */}
        <div className="videosec-center">
          <div className="videosec-circle-wrapper" onClick={() => setOpen(true)}>
            
            {/* Ripple rings */}
            <span className="videosec-ring ring1"></span>
            <span className="videosec-ring ring2"></span>

            {/* Main circle */}
            <div className="videosec-circle">
              <FaPlay className="videosec-play" />
            </div>
          </div>
        </div>

        {/* BOTTOM CONTENT */}
        <div className="videosec-bottom">
     <h2 className="videosec-heading">
 Elevate Your Brand Presence <span className="videosec-inline">Today</span>
</h2>

<p className="videosec-para">
 Discover how TSA Globe transforms businesses with premium signage, creative branding, and high-quality execution that leaves a lasting impression.
</p>
        </div>
      </div>

      {/* MODAL */}
      {open && (
      <div className="videosec-modal" onClick={() => setOpen(false)}>
  <div
    className="videosec-modal-content"
    onClick={(e) => e.stopPropagation()}
  >

    {/* ❌ CLOSE BUTTON */}
    <button 
      className="videosec-close"
      onClick={() => setOpen(false)}
    >
      ×
    </button>

    <iframe
      width="100%"
      height="100%"
      src="https://www.youtube.com/embed/KliXqlepdA0"
      title="Video"
      frameBorder="0"
      allow="autoplay; encrypted-media"
      allowFullScreen
    ></iframe>
  </div>
</div>
      )}
    </section>
  );
};

export default VideoSection;
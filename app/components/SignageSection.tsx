"use client";

import React from "react";
import "./SignageSection.css";

const SignageSection = () => {
  return (
    <section className="signagesec">
      <div className="signagesec-container">

        {/* BIG BACKGROUND TEXT */}
        <h1 className="signagesec-title">HOARDINGS</h1>

        {/* BOTTOM OVERLAY IMAGE */}
        <div className="signagesec-banner">
          <img src="/images/signage2.jpg" alt="Signage Banner" />
        </div>

      </div>
    </section>
  );
};

export default SignageSection;
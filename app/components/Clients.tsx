"use client";

import React from "react";
import "./Clients.css";

const logos = [
  "/images/client1.png",
  "/images/client2.png",
  "/images/client3.png",
  "/images/client4.png",
  "/images/client5.png",
  "/images/client6.png",
  "/images/client7.png",
  "/images/client8.png",
   "/images/client9.png",
    "/images/client10.png",
     "/images/client11.png",
      "/images/client12.png",

];

const Clients = () => {
  return (
    <section className="clients">
      <div className="clients-container">
      <h2 className="clients-heading">Trusted by <span>500+</span> Clients</h2>

   <div className="clients-marquee">
  <div className="clients-track">
    {logos.map((logo, idx) => (
      <div key={idx} className="clients-logo">
        <img src={logo} alt={`Client logo ${idx}`} />
      </div>
    ))}
    {/* Duplicate for seamless loop */}
    {logos.map((logo, idx) => (
      <div key={idx + logos.length} className="clients-logo">
        <img src={logo} alt={`Client logo duplicate ${idx}`} />
      </div>
    ))}
  </div>
</div>
      </div>
    </section>
  );
};

export default Clients;
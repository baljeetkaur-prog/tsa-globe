"use client";

import Link from "next/link";
import "./Contact.css";
import { FiArrowUpRight, FiMapPin, FiPhone } from "react-icons/fi";
import React, { useRef, useState } from "react";
import ReCAPTCHA from "react-google-recaptcha";
import toast, { Toaster } from "react-hot-toast";

const ContactPage = () => {
  const recaptchaRef = useRef<ReCAPTCHA>(null);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);

    const recaptchaValue = recaptchaRef.current?.getValue();
    if (!recaptchaValue) {
      toast.error("Please complete the CAPTCHA.");
      setLoading(false);
      return;
    }

    const form = e.currentTarget;
    const formData = new FormData(form);

    try {
      const response = await fetch("https://formspree.io/f/xpqoywez", {
        method: "POST",
        headers: { Accept: "application/json" },
        body: formData,
      });

      if (response.ok) {
        toast.success("Message sent successfully!");
        form.reset();
        recaptchaRef.current?.reset();
      } else {
        const data = await response.json();
        toast.error(data?.error || "Failed to send message.");
      }
    } catch (error) {
      toast.error("Something went wrong. Please try again later.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="maincontact">
      <Toaster position="top-right" reverseOrder={false} />

      {/* 🔥 BANNER */}
      <div className="maincontact-banner">
        <div className="maincontact-overlay"></div>
        <div className="maincontact-content">
          <h1>Contact Us</h1>
          <div className="maincontact-breadcrumb">
            <Link href="/">Home</Link>
            <span> &gt; </span>
            <span>Contact Us</span>
          </div>
        </div>
      </div>

      {/* SECTION */}
      <section className="maincontact-section">
        <div className="maincontact-container">
          {/* HEADER ROW */}
          <div className="maincontact-header-row">
            <div className="maincontact-badge">
              <span className="maincontact-badge-dot"></span>
              Get In Touch
            </div>
            <div className="maincontact-heading-column">
              <h2 className="maincontact-heading">
                Let’s Start a <span>Conversation</span>
              </h2>
            </div>
          </div>

          {/* CONTENT ROW */}
          <div className="maincontact-content-row">
            {/* LEFT SIDE */}
            <div className="maincontact-left">
              <div className="maincontact-info-grid">
                <div className="maincontact-info-box">
                  <h4 className="maincontact-info-title">
                    <FiMapPin className="maincontact-info-icon" />
                    Address
                  </h4>
                  <p>Opposite Novelty Sweets, Guru Hargobind Nagar, Phagwara, Punjab 144401</p>
                </div>

                <div className="maincontact-info-box">
                  <h4 className="maincontact-info-title">
                    <FiPhone className="maincontact-info-icon" />
                    Support
                  </h4>
                  <p>+91 988847-5608</p>
                  <p>tsaglobe1@gmail.com</p>
                </div>
              </div>

              <div className="maincontact-image">
                <img src="/images/contact_img.png" alt="contact" />
              </div>
            </div>

            {/* RIGHT SIDE FORM */}
            <div className="maincontact-right">
              <form className="maincontact-form" onSubmit={handleSubmit}>
                {/* ROW 1 */}
                <div className="maincontact-row">
                  <div className="maincontact-field">
                    <label>
                      Full Name <span className="required">*</span>
                    </label>
                    <input name="name" type="text" placeholder="Your Name" required />
                  </div>

                  <div className="maincontact-field">
                    <label>
                      Phone <span className="required">*</span>
                    </label>
                    <input name="phone" type="text" placeholder="Phone" required />
                  </div>
                </div>

                {/* ROW 2 */}
                <div className="maincontact-row">
                  <div className="maincontact-field">
                    <label>
                      Email Address <span className="required">*</span>
                    </label>
                    <input name="email" type="email" placeholder="Email Address" required />
                  </div>

                  <div className="maincontact-field">
                    <label>Subject</label>
                    <input name="subject" type="text" placeholder="Enter subject (optional)" />
                  </div>
                </div>

                {/* ROW 3 */}
                <div className="maincontact-field">
                  <label>
                    Your Message <span className="required">*</span>
                  </label>
                  <textarea name="message" rows={5} placeholder="Your Message Here..." required></textarea>
                </div>

                <div className="maincontact-field">
                  <ReCAPTCHA sitekey="6LdlbZssAAAAAPwFTySn9OyoOKkucfsjbZfYexKL" ref={recaptchaRef} />
                </div>

                <button type="submit" className="maincontact-btn" disabled={loading}>
                  {loading ? "Sending..." : "Send Message"}
                  <span className="maincontact-btn-icon">
                    <FiArrowUpRight className="maincontact-btn-arrow" />
                  </span>
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* GOOGLE MAP */}
      <div className="maincontact-map">
        <iframe
          src="https://www.google.com/maps/embed?pb=!1m14!1m8!1m3!1d3412.2311823186183!2d75.7699148!3d31.2143239!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x391af52131be33a7%3A0xf1270d3c28c60cc8!2sTSA%20Globe!5e0!3m2!1sen!2sin!4v1774674423919!5m2!1sen!2sin"
          width="100%"
          height="450"
          style={{ border: 0 }}
          allowFullScreen
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
        />
      </div>
    </div>
  );
};

export default ContactPage;
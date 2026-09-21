"use client";

import Link from "next/link";
import "./EnquireNow.css";
import React, { useRef, useState } from "react";
import ReCAPTCHA from "react-google-recaptcha";
import { FiArrowUpRight } from "react-icons/fi";
import toast, { Toaster } from "react-hot-toast";

export default function EnquireNow() {
  const recaptchaRef = useRef<ReCAPTCHA>(null);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);

    // Get captcha value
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
        headers: {
          Accept: "application/json",
        },
        body: formData,
      });

      if (response.ok) {
        toast.success("Enquiry submitted successfully!");
        form.reset();
        recaptchaRef.current?.reset();
      } else {
        const data = await response.json();
        toast.error(data?.error || "Failed to submit enquiry.");
      }
    } catch (error) {
      toast.error("Something went wrong. Try again later.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="enquireform">
      <Toaster position="top-right" reverseOrder={false} />

      {/* 🔥 BANNER */}
      <div className="enquireform-banner">
        <div className="enquireform-overlay"></div>
        <div className="enquireform-content">
          <h1>Enquire Now</h1>
          <div className="enquireform-breadcrumb">
            <Link href="/">Home</Link>
            <span> &gt; </span>
            <span>Enquire Now</span>
          </div>
        </div>
      </div>

      {/* SECTION */}
      <section className="enquireform-section">
        <div className="enquireform-container">
          {/* HEADER */}
          <div className="enquireform-header-row">
            <div className="enquireform-badge">
              <span className="enquireform-badge-dot"></span>
              Quick Enquiry
            </div>

            <div className="enquireform-heading-column">
              <h2 className="enquireform-heading">
                Tell Us About <span>Your Requirement</span>
              </h2>
            </div>
          </div>

          {/* FORM CENTER */}
          <div className="enquireform-form-wrapper">
            <form className="enquireform-form" onSubmit={handleSubmit}>
              {/* ROW 1 */}
              <div className="enquireform-row">
                <div className="enquireform-field">
                  <label>
                    Full Name <span className="required">*</span>
                  </label>
                  <input name="name" type="text" placeholder="Your Name" required />
                </div>
                <div className="enquireform-field">
                  <label>
                    Phone <span className="required">*</span>
                  </label>
                  <input name="phone" type="text" placeholder="Phone Number" required />
                </div>
              </div>

              {/* ROW 2 */}
              <div className="enquireform-row">
                <div className="enquireform-field">
                  <label>
                    Email <span className="required">*</span>
                  </label>
                  <input name="email" type="email" placeholder="Email Address" required />
                </div>
                <div className="enquireform-field">
                  <label>Business Name</label>
                  <input name="business" type="text" placeholder="Your Business Name" />
                </div>
              </div>

              {/* ROW 3 */}
              <div className="enquireform-row">
                <div className="enquireform-field">
                  <label>
                    Service Interested In <span className="required">*</span>
                  </label>
                  <select name="service" required>
                    <option value="">Select a Service</option>
                    <option value="advertisement-solutions">Advertisement Solutions</option>
                    <option value="flex-printing-hoarding">Flex Printing & Hoarding</option>
                    <option value="branding-print-materials">Branding & Print Materials</option>
                    <option value="premium-signage-solutions">Premium Signage Solutions</option>
                    <option value="led-display-systems">LED & Display Systems</option>
                    <option value="interior-fit-out">Interior & Fit Out Services</option>
                  </select>
                </div>
                <div className="enquireform-field">
                  <label>City</label>
                  <input name="city" type="text" placeholder="City" />
                </div>
              </div>

              {/* ROW 4 */}
              <div className="enquireform-field">
                <label>
                  Message <span className="required">*</span>
                </label>
                <textarea name="message" rows={5} placeholder="Tell us your requirement..." required></textarea>
              </div>

              {/* CAPTCHA */}
              <div className="enquireform-field">
                <ReCAPTCHA sitekey="6LdlbZssAAAAAPwFTySn9OyoOKkucfsjbZfYexKL" ref={recaptchaRef} />
              </div>

              {/* BUTTON */}
              <button type="submit" className="enquireform-btn new-btn" disabled={loading}>
                {loading ? "Submitting..." : "Submit Enquiry"}
                <span className="enquireform-btn-icon">
                  <FiArrowUpRight />
                </span>
              </button>
            </form>
          </div>
        </div>
      </section>

      {/* MAP */}
      <div className="enquireform-map">
        <iframe
          src="https://www.google.com/maps/embed?pb=!1m14!1m8!1m3!1d3412.2311823186183!2d75.7699148!3d31.2143239!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x391af52131be33a7%3A0xf1270d3c28c60cc8!2sTSA%20Globe!5e0!3m2!1sen!2sin!4v1774674423919!5m2!1sen!2sin"
          width="100%"
          height="450"
          style={{ border: 0 }}
          loading="lazy"
        />
      </div>
    </div>
  );
}
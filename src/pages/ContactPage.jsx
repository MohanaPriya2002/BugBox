import React, { useState } from 'react';
import Navbar from '../components/Navbar/Navbar';
import Hero from '../components/Header/NewHeader';
import Organizations from '../components/Organisations/Organizations';
import Comments from '../components/Comments/Comments';
import AccordionUsage from '../components/Accordian/Accordian';
import './ContactPage.css'; // Add custom styles

function ContactPage() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: '',
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    alert('Message sent!');
    // Here you can handle form submission logic
  };

  return (
    <div className="contact-page">
      <Navbar />
      <Hero />

      <section className="contact-form-section">
        <div className="contact-header">
          <h2>Get in Touch with Us</h2>
          <p>We're here to help you with your inquiries. Please fill out the form below!</p>
        </div>

        <form onSubmit={handleSubmit} className="contact-form">
          <div className="form-group">
            <label htmlFor="name">Full Name</label>
            <input
              type="text"
              id="name"
              name="name"
              value={formData.name}
              onChange={handleChange}
              placeholder="Enter your name"
              required />
          </div>

          <div className="form-group">
            <label htmlFor="email">Email</label>
            <input
              type="email"
              id="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              placeholder="Enter your email"
              required />
          </div>

          <div className="form-group">
            <label htmlFor="message">Message</label>
            <textarea
              id="message"
              name="message"
              value={formData.message}
              onChange={handleChange}
              placeholder="Write your message"
              required
            ></textarea>
          </div>

          <button type="submit" className="submit-button">Send Message</button>
        </form>
      </section>

      <section className="location-section">
        <h2>Our Location</h2>
        <div className="location-map">
          <iframe
            title="Google Map"
            src="https://www.google.com/maps/embed/v1/place?q=Deakin+University,+Melbourne&key=YOUR_GOOGLE_MAPS_API_KEY"
            allowFullScreen
            loading="lazy"
          ></iframe>
        </div>
      </section>

      <Organizations />
      <Comments />

      <section className="faq-section">
        <h2 id="faq">Frequently Asked Questions</h2>
        <AccordionUsage />
      </section>
    </div>
  );
}

export default ContactPage;


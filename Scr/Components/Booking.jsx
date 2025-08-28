import React, { useState } from 'react';

const BookingSection = () => {
  const [tab, setTab] = useState('install');

  return (
    <div className="booking-section">
      <h2>Contact & Booking</h2>
      <div className="booking-tabs">
        <button
          className={tab === 'install' ? 'active' : ''}
          onClick={() => setTab('install')}
        >
          Book Installation
        </button>
        <button
          className={tab === 'quote' ? 'active' : ''}
          onClick={() => setTab('quote')}
        >
          Request Quote / Walk-Through
        </button>
      </div>
      {tab === 'install' ? <InstallForm /> : <QuoteForm />}
    </div>
  );
};

const InstallForm = () => (
  <form className="booking-form">
    <h3>Window Tint Installation Appointment</h3>
    <label>
      Name:
      <input type="text" name="name" required />
    </label>
    <label>
      Phone:
      <input type="tel" name="phone" required />
    </label>
    <label>
      Email:
      <input type="email" name="email" required />
    </label>
    <label>
      Vehicle / Property Type:
      <input type="text" name="propertyType" placeholder="Car, SUV, Home, Office..." required />
    </label>
    <label>
      Preferred Date:
      <input type="date" name="date" required />
    </label>
    <label>
      Preferred Time:
      <input type="time" name="time" required />
    </label>
    <label>
      Special Requests:
      <textarea name="requests" placeholder="Anything specific?" />
    </label>
    <button type="submit">Book Appointment</button>
  </form>
);

const QuoteForm = () => (
  <form className="booking-form">
    <h3>Request Quote / Walk-Through</h3>
    <label>
      Name:
      <input type="text" name="name" required />
    </label>
    <label>
      Phone:
      <input type="tel" name="phone" required />
    </label>
    <label>
      Email:
      <input type="email" name="email" required />
    </label>
    <label>
      Location Address:
      <input type="text" name="address" required />
    </label>
    <label>
      Type of Property:
      <input type="text" name="propertyType" placeholder="Home, Office, etc." required />
    </label>
    <label>
      Preferred Date:
      <input type="date" name="date" required />
    </label>
    <label>
      Preferred Time:
      <input type="time" name="time" required />
    </label>
    <label>
      Project Details / Notes:
      <textarea name="notes" placeholder="Tell us about your project" />
    </label>
    <label>
      Upload Plans/Photos:
      <input type="file" name="attachments" accept="image/*,application/pdf" multiple />
    </label>
    <button type="submit">Request Quote</button>
  </form>
);

export default BookingSection;

"use client";

import { useState, type FormEvent } from "react";

// Booking inquiry preview (was site.js: bookingForm). Nothing is sent yet.
export function BookingForm() {
  const [status, setStatus] = useState("");

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setStatus("Inquiry preview complete. Your details were not sent.");
  }

  return (
    <form
      className="booking-form"
      id="booking-form"
      aria-describedby="booking-note"
      onSubmit={handleSubmit}
    >
      <div className="booking-fields">
        <label className="field">
          Your name
          <input name="name" autoComplete="name" required />
        </label>
        <label className="field">
          Email address
          <input type="email" name="email" autoComplete="email" required />
        </label>
        <label className="field">
          Event type
          <select name="eventType" required defaultValue="">
            <option value="" disabled>
              Select event type
            </option>
            <option value="club">Club night</option>
            <option value="festival">Festival</option>
            <option value="private">Private event</option>
            <option value="brand">Brand event</option>
            <option value="other">Other</option>
          </select>
        </label>
        <label className="field">
          Event date <span className="optional">(optional)</span>
          <input type="date" name="eventDate" />
        </label>
        <label className="field field-wide">
          City and venue
          <input
            name="location"
            placeholder="e.g. Lagos, venue TBC"
            required
          />
        </label>
        <label className="field field-wide">
          Tell us about the event
          <textarea name="details" rows={4} required />
        </label>
      </div>
      <div className="booking-submit">
        <button className="button button-red" type="submit">
          Send booking inquiry
        </button>
        <p id="booking-note">Preview form. Inquiries aren’t sent yet.</p>
      </div>
      <p className="form-status" id="booking-status" role="status">
        {status}
      </p>
    </form>
  );
}

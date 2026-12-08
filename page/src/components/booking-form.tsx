"use client";

import { motion } from "motion/react";
import { useState, type FormEvent } from "react";

const EVENT_TYPES = [
  { value: "club", label: "Club night" },
  { value: "festival", label: "Festival" },
  { value: "private", label: "Private event" },
  { value: "brand", label: "Brand event" },
  { value: "other", label: "Other" },
];

// Booking inquiry preview (was site.js: bookingForm). Nothing is sent yet.
export function BookingForm() {
  const [status, setStatus] = useState("");
  const [eventType, setEventType] = useState("");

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
        <fieldset className="field field-wide event-types">
          <legend>Event type</legend>
          <div className="chip-row">
            {EVENT_TYPES.map((type) => {
              const checked = eventType === type.value;
              return (
                <label className={`chip${checked ? " is-checked" : ""}`} key={type.value}>
                  <input
                    type="radio"
                    name="eventType"
                    value={type.value}
                    required
                    checked={checked}
                    onChange={() => setEventType(type.value)}
                  />
                  {checked ? (
                    <motion.span
                      className="chip-fill"
                      layoutId="event-type-fill"
                      transition={{ type: "spring", stiffness: 500, damping: 36 }}
                      aria-hidden="true"
                    />
                  ) : null}
                  <span className="chip-text">{type.label}</span>
                </label>
              );
            })}
          </div>
        </fieldset>
        <label className="field">
          Event date <span className="optional">(optional)</span>
          <input type="date" name="eventDate" />
        </label>
        <label className="field">
          City and venue
          <input name="location" placeholder="e.g. Lagos, venue TBC" required />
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
      <p className="form-status booking-slip" id="booking-status" role="status">
        {status}
      </p>
    </form>
  );
}

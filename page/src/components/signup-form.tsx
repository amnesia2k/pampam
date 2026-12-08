"use client";

import { AnimatePresence, motion } from "motion/react";
import { useState, type FormEvent } from "react";

// Guestlist (mailing list) preview (was site.js: signup). Nothing is submitted yet.
export function SignupForm() {
  const [message, setMessage] = useState("");
  const [stamped, setStamped] = useState(false);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setMessage("The mailing list is still in preview. No email address was submitted.");
    setStamped(true);
  }

  return (
    <form id="signup" onSubmit={handleSubmit}>
      <label htmlFor="email">Email address</label>
      <div className="form-row">
        <input
          id="email"
          type="email"
          name="email"
          autoComplete="email"
          placeholder="you@example.com"
          required
          aria-describedby="signup-note signup-message"
        />
        <button className="button button-black" type="submit">
          Sign me up
        </button>
      </div>
      <p id="signup-note">Preview form. The mailing list isn’t connected yet.</p>
      <p id="signup-message" role="status">
        {message}
      </p>
      {/* Rubber stamp slammed onto the form (decorative; the status text is the real message). */}
      <AnimatePresence>
        {stamped ? (
          <motion.div
            className="guestlist-stamp"
            aria-hidden="true"
            initial={{ opacity: 0, scale: 2.6, rotate: -26 }}
            animate={{ opacity: 1, scale: 1, rotate: -9 }}
            transition={{ type: "spring", stiffness: 520, damping: 17 }}
          >
            On the list
            <small>Preview — not sent yet</small>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </form>
  );
}

"use client";

import { useState, type FormEvent } from "react";

// Mailing list preview (was site.js: signup). Nothing is submitted yet.
export function SignupForm() {
  const [message, setMessage] = useState("");

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setMessage(
      "The mailing list is still in preview. No email address was submitted.",
    );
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
    </form>
  );
}

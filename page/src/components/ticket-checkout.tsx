"use client";

import { useRef, useState, type FormEvent } from "react";

// Sample ticket checkout preview (was tickets.js). No payment is taken.
const SAMPLE_TICKET_PRICE = 5000;
const formatTicketTotal = new Intl.NumberFormat("en-NG", {
  style: "currency",
  currency: "NGN",
  maximumFractionDigits: 0,
});

export function TicketCheckout() {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [quantity, setQuantity] = useState("1");
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState("");

  const total = formatTicketTotal.format(Number(quantity) * SAMPLE_TICKET_PRICE);

  function resetForm() {
    setQuantity("1");
    setEmail("");
    setStatus("");
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setStatus(
      "Payment preview complete. No payment was initiated and no tickets were issued.",
    );
  }

  return (
    <>
      <button
        className="button button-red"
        id="open-checkout"
        type="button"
        aria-haspopup="dialog"
        onClick={() => dialogRef.current?.showModal()}
      >
        Preview ticket checkout
      </button>
      <dialog
        className="checkout-dialog"
        id="checkout"
        ref={dialogRef}
        aria-labelledby="checkout-title"
        onClick={(event) => {
          if (event.target === dialogRef.current) dialogRef.current?.close();
        }}
        onClose={resetForm}
      >
        <div className="checkout-header">
          <div>
            <p className="eyebrow">
              <span className="disc-mark" aria-hidden="true"></span> Sample event
            </p>
            <h3 id="checkout-title">Your tickets.</h3>
          </div>
          <button
            className="button button-outline"
            id="close-checkout"
            type="button"
            onClick={() => dialogRef.current?.close()}
          >
            Close
          </button>
        </div>
        <p className="checkout-intro">
          Preview checkout for a sample show. No tickets are on sale.
        </p>
        <form id="ticket-form" onSubmit={handleSubmit}>
          <div className="checkout-line">
            <div>
              <strong>General admission</strong>
              <p>₦5,000 per ticket</p>
            </div>
            <label>
              Quantity
              <select
                name="quantity"
                id="ticket-quantity"
                value={quantity}
                onChange={(event) => setQuantity(event.target.value)}
              >
                <option value="1">1</option>
                <option value="2">2</option>
                <option value="3">3</option>
                <option value="4">4</option>
                <option value="5">5</option>
                <option value="6">6</option>
              </select>
            </label>
          </div>
          <label className="field">
            Email for your tickets
            <input
              type="email"
              name="email"
              autoComplete="email"
              required
              value={email}
              onChange={(event) => setEmail(event.target.value)}
            />
          </label>
          <div className="checkout-total">
            <span>Total</span>
            <output id="ticket-total" htmlFor="ticket-quantity">
              {total}
            </output>
          </div>
          <button className="button button-red" type="submit">
            Continue to payment
          </button>
          <p className="form-status" id="ticket-status" role="status">
            {status}
          </p>
        </form>
      </dialog>
    </>
  );
}

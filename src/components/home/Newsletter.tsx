"use client";

import { useState } from "react";
import { FiMail, FiSend } from "react-icons/fi";
import { toast } from "react-toastify";

export default function Newsletter() {
  const [email, setEmail] = useState("");

  const subscribe = (event: React.FormEvent) => {
    event.preventDefault();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      toast.error("Please enter a valid email address.");
      return;
    }
    toast.success("Subscribed! You will hear about new community events.");
    setEmail("");
  };

  return (
    <section className="mx-auto max-w-7xl px-4 pb-16 sm:px-6">
      <div className="rounded-box bg-neutral px-6 py-10 text-neutral-content sm:px-10">
        <div className="flex flex-col items-start justify-between gap-6 lg:flex-row lg:items-center">
          <div>
            <h2 className="flex items-center gap-3 text-white">
              <FiMail /> Subscribe to Our Newsletter
            </h2>
            <p className="mt-2 opacity-80">Get the latest events and community updates, once a week.</p>
          </div>
          <form onSubmit={subscribe} className="flex w-full max-w-md gap-2" noValidate>
            <label className="sr-only" htmlFor="newsletter-email">Email address</label>
            <input
              id="newsletter-email"
              type="email"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              placeholder="Enter your email address"
              className="input w-full bg-base-100 text-base-content"
            />
            <button type="submit" className="btn btn-primary shrink-0">
              Subscribe <FiSend />
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}

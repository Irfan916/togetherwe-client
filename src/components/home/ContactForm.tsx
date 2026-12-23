"use client";

import { useState } from "react";
import { FiSend } from "react-icons/fi";
import { toast } from "react-toastify";

export default function ContactForm() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");
  const [errors, setErrors] = useState<Record<string, string>>({});

  const handleSubmit = (event: React.FormEvent) => {
    event.preventDefault();
    const next: Record<string, string> = {};
    if (name.trim().length < 3) next.name = "Please enter your name.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) next.email = "Please enter a valid email address.";
    if (subject.trim().length < 3) next.subject = "Please add a subject.";
    if (message.trim().length < 10) next.message = "Message must be at least 10 characters.";
    setErrors(next);
    if (Object.keys(next).length > 0) {
      toast.error("Please fix the highlighted fields.");
      return;
    }
    toast.success("Message sent! We will get back to you soon.");
    setName("");
    setEmail("");
    setSubject("");
    setMessage("");
  };

  const field = (
    id: string,
    label: string,
    value: string,
    setValue: (value: string) => void,
    props: React.InputHTMLAttributes<HTMLInputElement>,
  ) => (
    <div>
      <label htmlFor={id} className="label font-medium">{label}</label>
      <input
        id={id}
        value={value}
        onChange={(event) => setValue(event.target.value)}
        className={`input w-full ${errors[id] ? "input-error" : ""}`}
        aria-invalid={Boolean(errors[id])}
        {...props}
      />
      {errors[id] && <p className="mt-1 text-sm text-error">{errors[id]}</p>}
    </div>
  );

  return (
    <form onSubmit={handleSubmit} className="rounded-box border border-base-300 bg-base-100 p-6 shadow-sm" noValidate>
      <h2 className="!text-2xl">Send Us a Message</h2>
      <div className="mt-5 grid gap-4 sm:grid-cols-2">
        {field("name", "Your Name", name, setName, { type: "text", autoComplete: "name", placeholder: "Enter your name" })}
        {field("email", "Your Email", email, setEmail, { type: "email", autoComplete: "email", placeholder: "Enter your email" })}
      </div>
      <div className="mt-4">
        {field("subject", "Subject", subject, setSubject, { type: "text", placeholder: "What is this about?" })}
      </div>
      <div className="mt-4">
        <label htmlFor="message" className="label font-medium">Message</label>
        <textarea
          id="message"
          value={message}
          onChange={(event) => setMessage(event.target.value)}
          rows={5}
          placeholder="Write your message..."
          className={`textarea w-full ${errors.message ? "textarea-error" : ""}`}
          aria-invalid={Boolean(errors.message)}
        />
        {errors.message && <p className="mt-1 text-sm text-error">{errors.message}</p>}
      </div>
      <button type="submit" className="btn btn-primary mt-5">
        Send Message <FiSend />
      </button>
    </form>
  );
}

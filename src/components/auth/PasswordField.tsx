"use client";

import { useState } from "react";
import { FiEye, FiEyeOff, FiLock } from "react-icons/fi";

export default function PasswordField({
  id,
  label,
  value,
  onChange,
  autoComplete,
  error,
}: {
  id: string;
  label: string;
  value: string;
  onChange: (value: string) => void;
  autoComplete: string;
  error?: string;
}) {
  const [show, setShow] = useState(false);
  return (
    <div>
      <label htmlFor={id} className="label font-medium">{label}</label>
      <label className={`input flex w-full items-center gap-2 ${error ? "input-error" : ""}`}>
        <FiLock className="opacity-60" />
        <input
          id={id}
          type={show ? "text" : "password"}
          value={value}
          onChange={(event) => onChange(event.target.value)}
          autoComplete={autoComplete}
          placeholder="Enter your password"
          className="grow"
          aria-invalid={Boolean(error)}
        />
        <button
          type="button"
          onClick={() => setShow((value) => !value)}
          aria-label={show ? "Hide password" : "Show password"}
          className="opacity-60 hover:opacity-100"
        >
          {show ? <FiEyeOff /> : <FiEye />}
        </button>
      </label>
      {error && <p className="mt-1 text-sm text-error">{error}</p>}
    </div>
  );
}

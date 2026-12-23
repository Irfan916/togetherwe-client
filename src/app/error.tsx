"use client";

import Link from "next/link";
import { FiAlertTriangle, FiHome, FiRefreshCw } from "react-icons/fi";

export default function ErrorPage({ reset }: { error: Error; reset: () => void }) {
  return (
    <div className="mx-auto flex max-w-xl flex-col items-center px-4 py-24 text-center">
      <span className="flex h-16 w-16 items-center justify-center rounded-full bg-error/10 text-error">
        <FiAlertTriangle size={30} />
      </span>
      <h1 className="mt-6 !text-3xl">Something went wrong</h1>
      <p className="mt-3 opacity-75">
        Our server may be waking up from sleep. Give it a few seconds and try again.
      </p>
      <div className="mt-8 flex flex-wrap justify-center gap-3">
        <button type="button" onClick={reset} className="btn btn-primary">
          <FiRefreshCw /> Try Again
        </button>
        <Link href="/" className="btn btn-outline">
          <FiHome /> Back to Home
        </Link>
      </div>
    </div>
  );
}

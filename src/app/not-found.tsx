import Link from "next/link";
import { FiArrowRight, FiHome } from "react-icons/fi";

export default function NotFound() {
  return (
    <div className="mx-auto flex max-w-xl flex-col items-center px-4 py-24 text-center">
      <p className="font-heading text-7xl font-extrabold text-primary">404</p>
      <h1 className="mt-4 !text-3xl">Page Not Found</h1>
      <p className="mt-3 opacity-75">
        The page you are looking for does not exist or may have been moved.
      </p>
      <div className="mt-8 flex flex-wrap justify-center gap-3">
        <Link href="/" className="btn btn-primary">
          <FiHome /> Back to Home
        </Link>
        <Link href="/upcoming-events" className="btn btn-outline btn-primary">
          Upcoming Events <FiArrowRight />
        </Link>
      </div>
    </div>
  );
}

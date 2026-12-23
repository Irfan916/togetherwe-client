import Link from "next/link";
import { FiInbox } from "react-icons/fi";

export default function EmptyState({
  title,
  message,
  actionHref,
  actionLabel,
}: {
  title: string;
  message: string;
  actionHref?: string;
  actionLabel?: string;
}) {
  return (
    <div className="flex flex-col items-center gap-3 rounded-box border border-dashed border-base-300 bg-base-200 px-6 py-14 text-center">
      <span className="flex h-14 w-14 items-center justify-center rounded-full bg-base-100 text-primary">
        <FiInbox size={26} />
      </span>
      <h3>{title}</h3>
      <p className="max-w-md text-sm opacity-75">{message}</p>
      {actionHref && actionLabel && (
        <Link href={actionHref} className="btn btn-primary mt-2">
          {actionLabel}
        </Link>
      )}
    </div>
  );
}

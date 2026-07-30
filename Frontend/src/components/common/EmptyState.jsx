import { Inbox } from "lucide-react";

export default function EmptyState({
  title,
  description,
  buttonText,
  onAction,
}) {
  return (
    <div className="mt-8 rounded-2xl bg-white p-12 text-center shadow-sm border border-slate-200">
      <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-blue-100">
        <Inbox size={30} className="text-blue-600" />
      </div>

      <h2 className="mt-6 text-2xl font-semibold text-slate-800">
        {title}
      </h2>

      <p className="mt-3 text-slate-500 max-w-md mx-auto">
        {description}
      </p>

      {buttonText && (
        <button
          onClick={onAction}
          className="mt-8 rounded-xl bg-blue-600 px-6 py-3 text-white font-medium transition hover:bg-blue-700"
        >
          {buttonText}
        </button>
      )}
    </div>
  );
}
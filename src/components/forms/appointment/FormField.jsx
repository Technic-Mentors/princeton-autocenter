export default function FormField({ label, error, children }) {
  return (
    <div>
      <label className="mb-1.5 block text-xs font-bold uppercase tracking-wide text-brand-navy">
        {label}
      </label>
      {children}
      {error && <p className="mt-1 text-xs text-brand-red">{error}</p>}
    </div>
  );
}

export const inputClass = (hasError) =>
  `w-full rounded-xl border bg-white px-4 py-3 text-sm outline-none transition-colors focus:ring-2 focus:ring-brand-blue/30 ${
    hasError ? "border-brand-red" : "border-black/10"
  }`;

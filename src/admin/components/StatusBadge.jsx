const STYLES = {
  pending: "bg-amber-100 text-amber-700",
  confirmed: "bg-blue-100 text-blue-700",
  in_progress: "bg-indigo-100 text-indigo-700",
  completed: "bg-green-100 text-green-700",
  cancelled: "bg-red-100 text-red-700",
  active: "bg-green-100 text-green-700",
  inactive: "bg-gray-200 text-gray-600",
  published: "bg-green-100 text-green-700",
  draft: "bg-gray-200 text-gray-600",
  new: "bg-blue-100 text-blue-700",
  read: "bg-gray-200 text-gray-600",
  replied: "bg-green-100 text-green-700",
  archived: "bg-gray-200 text-gray-500",
};

const LABELS = {
  in_progress: "In Progress",
};

export default function StatusBadge({ status }) {
  const style = STYLES[status] || "bg-gray-200 text-gray-600";
  const label = LABELS[status] || (status ? status[0].toUpperCase() + status.slice(1) : "—");
  return (
    <span className={`inline-flex items-center rounded-full px-2.5 py-1 text-xs font-bold capitalize ${style}`}>
      {label}
    </span>
  );
}

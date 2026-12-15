import { Plus, Trash2, GripVertical } from "lucide-react";
import { inputClass } from "./common";

export default function StringListEditor({ label, items, onChange, placeholder }) {
  const update = (i, value) => {
    const next = [...items];
    next[i] = value;
    onChange(next);
  };
  const remove = (i) => onChange(items.filter((_, idx) => idx !== i));
  const add = () => onChange([...items, ""]);

  return (
    <div>
      <div className="mb-1.5 flex items-center justify-between">
        <label className="text-xs font-bold uppercase tracking-wide text-brand-navy">{label}</label>
        <button type="button" onClick={add} className="inline-flex items-center gap-1 text-xs font-bold text-brand-blue">
          <Plus className="h-3.5 w-3.5" /> Add
        </button>
      </div>
      <div className="flex flex-col gap-2">
        {items.length === 0 && <p className="text-xs text-brand-muted">None yet — click Add.</p>}
        {items.map((item, i) => (
          <div key={i} className="flex items-center gap-2">
            <GripVertical className="h-4 w-4 shrink-0 text-brand-muted/50" />
            <input
              value={item}
              onChange={(e) => update(i, e.target.value)}
              placeholder={placeholder}
              className={inputClass}
            />
            <button type="button" onClick={() => remove(i)} className="shrink-0 text-brand-red hover:text-brand-red-dark">
              <Trash2 className="h-4 w-4" />
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

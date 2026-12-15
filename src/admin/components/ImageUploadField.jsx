import { useRef, useState } from "react";
import { Upload, Loader2, X } from "lucide-react";
import { uploadImage } from "../../services/api/uploadApi";
import { resolveImageUrl } from "../../services/api/apiClient";
import { useToast } from "../context/ToastContext";

export default function ImageUploadField({ folder, value, onChange }) {
  const toast = useToast();
  const inputRef = useRef(null);
  const [uploading, setUploading] = useState(false);

  const handleFile = async (file) => {
    if (!file) return;
    setUploading(true);
    try {
      const path = await uploadImage(folder, file);
      onChange(path);
    } catch (err) {
      toast.error(err.message || "Upload failed.");
    } finally {
      setUploading(false);
    }
  };

  return (
    <div>
      <div className="flex items-center gap-4">
        <div className="flex h-20 w-20 shrink-0 items-center justify-center overflow-hidden rounded-xl border border-dashed border-black/15 bg-brand-light">
          {value ? (
            <img src={resolveImageUrl(value)} alt="" className="h-full w-full object-cover" />
          ) : (
            <Upload className="h-5 w-5 text-brand-muted" />
          )}
        </div>
        <div className="flex flex-col gap-2">
          <button
            type="button"
            onClick={() => inputRef.current?.click()}
            disabled={uploading}
            className="inline-flex items-center gap-1.5 rounded-full bg-brand-light px-4 py-2 text-xs font-bold text-brand-navy hover:bg-black/5 disabled:opacity-60"
          >
            {uploading ? <Loader2 className="h-3.5 w-3.5 animate-spin" /> : <Upload className="h-3.5 w-3.5" />}
            {uploading ? "Uploading..." : value ? "Replace Image" : "Upload Image"}
          </button>
          {value && (
            <button
              type="button"
              onClick={() => onChange("")}
              className="inline-flex items-center gap-1 text-xs font-semibold text-brand-red"
            >
              <X className="h-3 w-3" /> Remove
            </button>
          )}
        </div>
        <input
          ref={inputRef}
          type="file"
          accept="image/png,image/jpeg,image/webp,image/gif"
          className="hidden"
          onChange={(e) => handleFile(e.target.files?.[0])}
        />
      </div>
    </div>
  );
}

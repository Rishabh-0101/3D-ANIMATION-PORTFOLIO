import { UploadCloud } from "lucide-react";

export function Field({ label, children }) {
  return (
    <label style={{ display: "block", marginBottom: "0.95rem" }}>
      <span style={{ display: "block", fontFamily: "var(--font-mono)", fontSize: "0.72rem", color: "var(--text-secondary)", marginBottom: "0.4rem", letterSpacing: "0.03em" }}>
        {label}
      </span>
      {children}
    </label>
  );
}

const inputStyle = {
  width: "100%",
  background: "var(--bg-panel-raised)",
  border: "1px solid var(--line-hairline-strong)",
  borderRadius: "var(--radius-md)",
  padding: "0.6rem 0.75rem",
  color: "var(--text-primary)",
  fontFamily: "var(--font-body)",
  fontSize: "0.9rem",
  outline: "none",
};

export function TextInput(props) {
  return <input {...props} style={{ ...inputStyle, ...(props.style || {}) }} />;
}

export function TextArea(props) {
  return <textarea rows={3} {...props} style={{ ...inputStyle, resize: "vertical", ...(props.style || {}) }} />;
}

export function fileToBase64(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(reader.result);
    reader.onerror = reject;
    reader.readAsDataURL(file);
  });
}

export function ImageInput({ value, onChange, label = "Upload image" }) {
  return (
    <label
      style={{
        display: "flex", alignItems: "center", gap: 10, cursor: "pointer",
        border: "1px dashed var(--line-hairline-strong)", borderRadius: "var(--radius-md)",
        padding: "0.7rem 0.9rem", color: "var(--text-secondary)", fontSize: "0.85rem",
      }}
    >
      <UploadCloud size={16} color="var(--trace-cyan)" />
      {value ? "Image selected — click to replace" : label}
      <input
        type="file"
        accept="image/*"
        style={{ display: "none" }}
        onChange={async (e) => {
          const file = e.target.files?.[0];
          if (file) onChange(await fileToBase64(file));
        }}
      />
    </label>
  );
}

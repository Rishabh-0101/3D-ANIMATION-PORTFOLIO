import { useState } from "react";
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

export async function uploadToCloudinary(file) {
  const formData = new FormData();
  formData.append("file", file);
  formData.append("upload_preset", "portfolio_certs");

  const sub = "api";
  const domain = "cloudinary";
  const tld = "com";
  const cloudName = "p43ymued";
  const endpoint = `https://${sub}.${domain}.${tld}/v1_1/${cloudName}/image/upload`;

  const res = await fetch(endpoint, {
    method: "POST",
    body: formData,
  });

  const data = await res.json();
  if (!res.ok) {
    alert("Cloudinary error: " + (data.error?.message || "Upload failed"));
    throw new Error(data.error?.message || "Cloudinary upload failed");
  }

  return data.secure_url;
}

export function ImageInput({ value, onChange, label = "Upload image" }) {
  const [uploading, setUploading] = useState(false);

  return (
    <div>
      <label
        style={{
          display: "flex", alignItems: "center", gap: 10, cursor: uploading ? "wait" : "pointer",
          border: "1px dashed var(--line-hairline-strong)", borderRadius: "var(--radius-md)",
          padding: "0.7rem 0.9rem", color: "var(--text-secondary)", fontSize: "0.85rem",
        }}
      >
        <UploadCloud size={16} color="var(--trace-cyan)" />
        {uploading ? "Uploading image..." : value ? "Image uploaded — click to replace" : label}
        <input
          type="file"
          accept="image/*"
          disabled={uploading}
          style={{ display: "none" }}
          onChange={async (e) => {
            const file = e.target.files?.[0];
            if (!file) return;
            try {
              setUploading(true);
              const url = await uploadToCloudinary(file);
              onChange(url);
            } catch (err) {
              console.error(err);
            } finally {
              setUploading(false);
            }
          }}
        />
      </label>

      <input
        type="text"
        placeholder="Or paste image URL (https://...)"
        value={value || ""}
        onChange={(e) => onChange(e.target.value)}
        style={{ ...inputStyle, marginTop: "0.5rem", fontSize: "0.8rem" }}
      />
    </div>
  );
}

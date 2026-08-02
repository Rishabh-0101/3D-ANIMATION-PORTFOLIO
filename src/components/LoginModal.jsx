import { useState } from "react";
import Modal from "./Modal";
import { Field, TextInput } from "./FormField";
import { useAuth } from "../context/AuthContext";

export default function LoginModal({ open, onClose }) {
  const { login } = useAuth();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  const submit = async (e) => {
    e.preventDefault();
    setError("");
    setBusy(true);
    try {
      await login(email, password);
      setPassword("");
      onClose();
    } catch (err) {
      setError("Login failed — check the email and password.");
    } finally {
      setBusy(false);
    }
  };

  return (
    <Modal open={open} onClose={onClose} title="Owner login">
      <form onSubmit={submit}>
        <Field label="Email">
          <TextInput type="email" value={email} onChange={(e) => setEmail(e.target.value)} required autoFocus />
        </Field>
        <Field label="Password">
          <TextInput type="password" value={password} onChange={(e) => setPassword(e.target.value)} required />
        </Field>
        {error && (
          <p style={{ color: "var(--signal-red, #ff6b6b)", fontFamily: "var(--font-mono)", fontSize: "0.78rem", marginTop: "-0.4rem", marginBottom: "0.8rem" }}>
            {error}
          </p>
        )}
        <button type="submit" className="btn primary" disabled={busy} style={{ width: "100%", justifyContent: "center", marginTop: "0.5rem" }}>
          {busy ? "Signing in…" : "Sign in"}
        </button>
      </form>
    </Modal>
  );
}

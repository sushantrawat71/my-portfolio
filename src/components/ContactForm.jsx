import { useRef, useState } from "react";

const initialValues = { name: "", email: "", subject: "", message: "" };
const fields = {
  name: { label: "Name", type: "text", autoComplete: "name", minLength: 2 },
  email: { label: "Email", type: "email", autoComplete: "email" },
  subject: { label: "Subject", type: "text", minLength: 3 },
  message: { label: "Message", minLength: 10 },
};
const rules = {
  name: (value) =>
    value.trim().length >= 2 ? "" : "Please enter at least 2 characters.",
  email: (value) =>
    /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value.trim())
      ? ""
      : "Please enter a valid email address.",
  subject: (value) =>
    value.trim().length >= 3 ? "" : "Please enter a subject.",
  message: (value) =>
    value.trim().length >= 10 ? "" : "Please enter at least 10 characters.",
};

const icons = {
  name: (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="M20 21a8 8 0 0 0-16 0" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
      <circle cx="12" cy="7" r="4" stroke="currentColor" strokeWidth="2" />
    </svg>
  ),
  email: (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="M4 6h16v12H4z" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" />
      <path d="m4 7 8 6 8-6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  ),
  subject: (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="M7 3h7l4 4v14H7z" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" />
      <path d="M14 3v5h5M10 12h6M10 16h6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
    </svg>
  ),
  message: (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="M21 15a4 4 0 0 1-4 4H8l-5 3V7a4 4 0 0 1 4-4h10a4 4 0 0 1 4 4z" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" />
      <path d="M8 9h8M8 13h5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
    </svg>
  ),
};

const placeholders = {
  name: "Your name",
  email: "your@email.com",
  subject: "What's this about?",
  message: "Write your message here...",
};

async function readApiResponse(response) {
  const body = await response.text();

  if (!body.trim()) {
    throw new Error(
      response.ok
        ? "The contact service returned an empty response. Please try again."
        : "The contact service is unavailable. Please try again later.",
    );
  }

  try {
    return JSON.parse(body);
  } catch {
    throw new Error(
      response.ok
        ? "The contact service returned an invalid response. Please try again."
        : "The contact service is unavailable. Please try again later.",
    );
  }
}

export default function ContactForm() {
  const [values, setValues] = useState(initialValues);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState("");
  const [success, setSuccess] = useState(false);
  const [sending, setSending] = useState(false);
  const pending = useRef(false);
  const inputs = useRef({});

  async function submit(event) {
    event.preventDefault();
    if (pending.current) return;
    setSuccess(false);
    const nextErrors = Object.fromEntries(
      Object.keys(fields).map((id) => [id, rules[id](values[id])]),
    );
    setErrors(nextErrors);
    const invalid = Object.keys(fields).find((id) => nextErrors[id]);
    if (invalid) {
      setStatus("Please correct the highlighted fields.");
      inputs.current[invalid]?.focus();
      return;
    }
    pending.current = true;
    setSending(true);
    setStatus("Sending...");
    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: values.name.trim(),
          email: values.email.trim(),
          subject: values.subject.trim(),
          message: values.message.trim(),
        }),
      });
      const result = await readApiResponse(response);
      if (!response.ok || !result.success) {
        throw new Error(result.error || "Unable to send message.");
      }
      setValues(initialValues);
      setErrors({});
      setSuccess(true);
      setStatus("Message sent successfully! I'll get back to you soon.");
    } catch (err) {
      console.error("Contact form error:", err);
      setStatus(
        err.message && err.message !== "Failed to fetch"
          ? err.message
          : "Unable to send your message. Please try again."
      );
    } finally {
      pending.current = false;
      setSending(false);
    }
  }

  function field(id) {
    const { label, ...attributes } = fields[id];
    const props = {
      ...attributes,
      id,
      name: id,
      required: true,
      value: values[id],
      ref: (element) => {
        inputs.current[id] = element;
      },
      className: errors[id] ? "invalid" : undefined,
      placeholder: placeholders[id],
      "aria-invalid": Boolean(errors[id]),
      "aria-describedby": errors[id] ? `${id}Error` : undefined,
      onBlur: () =>
        setErrors((previous) => ({ ...previous, [id]: rules[id](values[id]) })),
      onChange: (event) => {
        const value = event.target.value;
        setValues((previous) => ({ ...previous, [id]: value }));
        if (errors[id])
          setErrors((previous) => ({ ...previous, [id]: rules[id](value) }));
      },
    };
    return (
      <div className="form-group">
        <label htmlFor={id}>{label}</label>
        <div className={`input-shell input-shell-${id}`}>
          <span className="field-icon">{icons[id]}</span>
          {id === "message" ? (
            <textarea {...props} rows={5} />
          ) : (
            <input {...props} />
          )}
        </div>
        <span className="error-message" id={`${id}Error`}>
          {errors[id]}
        </span>
      </div>
    );
  }

  return (
    <form
      className="contact-form"
      id="contactForm"
      onSubmit={submit}
      noValidate
    >
      <div className="contact-form-head">
        <span className="form-head-icon" aria-hidden="true">
          <svg viewBox="0 0 24 24" fill="none">
            <path d="m22 2-7 20-4-9-9-4 20-7Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
            <path d="M22 2 11 13" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
          </svg>
        </span>
        <span>
          <strong>{"Send Me a Message"}</strong>
          <small>{"Fill out the form below and I'll get back to you as soon as possible."}</small>
        </span>
      </div>
      {status && (
        <p
          className={`form-notice${success ? " valid" : ""}`}
          id="formStatus"
          role="status"
          aria-live="polite"
        >
          {status}
        </p>
      )}
      <div className="form-row">
        {field("name")}
        {field("email")}
      </div>
      {field("subject")}
      {field("message")}
      <div className="form-actions">
        <button className="btn btn-primary" type="submit" disabled={sending}>
          <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
            <path d="m22 2-7 20-4-9-9-4 20-7Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
            <path d="M22 2 11 13" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
          </svg>
          <span>{sending ? "Sending..." : "Send Message"}</span>
          <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
            <path d="M5 12h14M13 5l7 7-7 7" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </button>
        <p>{"I'll get back to you as soon as possible."}</p>
      </div>
    </form>
  );
}

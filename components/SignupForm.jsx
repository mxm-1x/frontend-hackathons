"use client";

import { useRef } from "react";

export default function SignupForm() {
  const formRef = useRef(null);
  const messageRef = useRef(null);

  const handleSubmit = (event) => {
    event.preventDefault();
    const form = formRef.current;
    const message = messageRef.current;
    if (!form || !message) return;

    const formData = new FormData(form);
    const email = String(formData.get("email") || "");
    const process = String(formData.get("process") || "");

    if (!email.includes("@") || process.trim().length < 8) {
      message.dataset.tone = "error";
      message.textContent = "Add a work email and a process with enough detail.";
      return;
    }

    form.classList.add("is-loading");
    message.dataset.tone = "neutral";
    message.textContent = "Mapping intake fields.";

    window.setTimeout(() => {
      form.classList.remove("is-loading");
      message.dataset.tone = "success";
      message.textContent = "Access request staged. We will send the run map.";
      form.reset();
    }, 620);
  };

  return (
    <form className="signup-form" ref={formRef} onSubmit={handleSubmit} noValidate>
      <div className="field-group">
        <label htmlFor="email">Work email</label>
        <input
          id="email"
          name="email"
          type="email"
          placeholder="mara@company.com"
          autoComplete="email"
          suppressHydrationWarning
        />
        <span className="form-helper">Used only for the beta invite.</span>
      </div>
      <div className="field-group">
        <label htmlFor="process">Messy process</label>
        <input
          id="process"
          name="process"
          type="text"
          placeholder="Vendor invoice exception review"
          suppressHydrationWarning
        />
        <span className="form-helper">Name the workflow you would automate first.</span>
      </div>
      <div className="form-skeleton" aria-hidden="true">
        <span className="skeleton-line" />
        <span className="skeleton-line" />
      </div>
      <button className="button primary" type="submit">
        Request beta access
      </button>
      <p className="form-message" ref={messageRef} role="status" aria-live="polite" />
    </form>
  );
}

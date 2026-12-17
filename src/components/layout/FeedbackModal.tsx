"use client";

import { useEffect, useState, type FormEvent } from "react";
import { CheckCircle2, Mail, MessageSquare, X } from "lucide-react";
import { siteConfig } from "@/content/data/profile";

export function FeedbackModal() {
  const [open, setOpen] = useState(false);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");
  const [botcheck, setBotcheck] = useState(false);
  const [status, setStatus] = useState<"idle" | "submitting" | "sent" | "mailto" | "error">("idle");
  const [errorMessage, setErrorMessage] = useState("");

  useEffect(() => {
    const handleExternalOpen = () => setOpen(true);
    window.addEventListener("open-feedback-modal", handleExternalOpen);
    return () => {
      window.removeEventListener("open-feedback-modal", handleExternalOpen);
    };
  }, []);

  useEffect(() => {
    if (!open) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
      }
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [open]);

  const resetForm = () => {
    setName("");
    setEmail("");
    setSubject("");
    setMessage("");
    setBotcheck(false);
    setStatus("idle");
    setErrorMessage("");
  };

  const handleClose = () => {
    setOpen(false);
    if (status === "sent" || status === "mailto") {
      resetForm();
    }
  };

  const buildMailtoHref = () => {
    const resolvedSubject = encodeURIComponent(
      subject.trim() || `Portfolio message${name.trim() ? ` from ${name.trim()}` : ""}`
    );
    const pagePath = typeof window !== "undefined" ? window.location.pathname : "/";
    const details = [
      name.trim() ? `Name: ${name.trim()}` : null,
      email.trim() ? `Email: ${email.trim()}` : null,
      `Page: ${pagePath}`,
      "",
      message.trim(),
    ]
      .filter((line): line is string => line !== null)
      .join("\n");

    return `mailto:${siteConfig.email}?subject=${resolvedSubject}&body=${encodeURIComponent(details)}`;
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (botcheck) return;

    const trimmedMessage = message.trim();
    if (!trimmedMessage) {
      setStatus("error");
      setErrorMessage("Please enter a message before sending.");
      return;
    }

    const accessKey = process.env.NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY?.trim();
    if (!accessKey) {
      window.location.href = buildMailtoHref();
      setStatus("mailto");
      return;
    }

    setStatus("submitting");
    setErrorMessage("");

    try {
      const pagePath = typeof window !== "undefined" ? window.location.pathname : "/";
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          access_key: accessKey,
          subject: subject.trim() || `Portfolio message${name.trim() ? ` from ${name.trim()}` : ""}`,
          from_name: name.trim() || "Portfolio Visitor",
          email: email.trim() || undefined,
          replyto: email.trim() || undefined,
          page: pagePath,
          message: trimmedMessage,
          botcheck: "",
        }),
      });

      const data = (await response.json()) as { success?: boolean; message?: string };
      if (!response.ok || !data.success) {
        throw new Error(data.message || "Unable to send message right now.");
      }

      setStatus("sent");
    } catch (error) {
      setStatus("error");
      setErrorMessage(
        error instanceof Error
          ? error.message
          : "Unable to send message right now. You can send via email instead."
      );
    }
  };

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        className="inline-flex items-center gap-2 rounded-md bg-[var(--accent-primary)] px-3.5 py-2 text-sm font-medium text-white dark:text-slate-950 transition-opacity hover:opacity-90"
      >
        <MessageSquare className="h-4 w-4" aria-hidden="true" />
        Get in touch
      </button>

      {open && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-xs"
          onClick={handleClose}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="feedback-modal-title"
            className="max-h-[90vh] w-full max-w-md overflow-y-auto rounded-xl border border-[var(--border-strong)] bg-[var(--bg-surface)] p-6 shadow-xl"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="flex items-center justify-between gap-4">
              <h3
                id="feedback-modal-title"
                className="text-base font-semibold tracking-tight text-[var(--text-primary)]"
              >
                Get in touch
              </h3>
              <button
                type="button"
                onClick={handleClose}
                aria-label="Close feedback dialog"
                className="rounded-md p-1 text-[var(--text-muted)] transition-colors hover:bg-[var(--bg-subtle)] hover:text-[var(--text-primary)]"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>

            {status === "sent" || status === "mailto" ? (
              <div className="py-6 text-center">
                <CheckCircle2
                  className="mx-auto h-9 w-9 text-[var(--accent-secondary)]"
                  aria-hidden="true"
                />
                <h4 className="mt-3 text-base font-semibold text-[var(--text-primary)]">
                  {status === "sent" ? "Message sent" : "Email draft opened"}
                </h4>
                <p className="mt-1.5 text-sm text-[var(--text-secondary)]">
                  {status === "sent"
                    ? `Thanks for reaching out. Your message has been sent to ${siteConfig.email}.`
                    : `Your email client was opened to send this message to ${siteConfig.email}.`}
                </p>
                <div className="mt-5 flex justify-center gap-2.5">
                  <button
                    type="button"
                    onClick={resetForm}
                    className="rounded-md border border-[var(--border-subtle)] bg-[var(--bg-canvas)] px-3.5 py-2 text-xs font-medium text-[var(--text-primary)] transition-colors hover:border-[var(--border-strong)]"
                  >
                    Send another
                  </button>
                  <button
                    type="button"
                    onClick={handleClose}
                    className="rounded-md bg-[var(--accent-primary)] px-3.5 py-2 text-xs font-medium text-white dark:text-slate-950 transition-opacity hover:opacity-90"
                  >
                    Done
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="mt-4 space-y-4">
                <input
                  type="checkbox"
                  name="botcheck"
                  checked={botcheck}
                  onChange={(event) => setBotcheck(event.target.checked)}
                  className="hidden"
                  tabIndex={-1}
                  autoComplete="off"
                  aria-hidden="true"
                />

                <div>
                  <label
                    htmlFor="feedback-name"
                    className="block text-xs font-medium text-[var(--text-secondary)]"
                  >
                    Name
                  </label>
                  <input
                    id="feedback-name"
                    type="text"
                    value={name}
                    onChange={(event) => setName(event.target.value)}
                    placeholder="Your name"
                    maxLength={120}
                    className="mt-1.5 w-full rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-canvas)] px-3.5 py-2.5 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:border-[var(--accent-primary)] focus:outline-none"
                  />
                </div>

                <div>
                  <label
                    htmlFor="feedback-email"
                    className="block text-xs font-medium text-[var(--text-secondary)]"
                  >
                    Email Address
                  </label>
                  <input
                    id="feedback-email"
                    type="email"
                    value={email}
                    onChange={(event) => setEmail(event.target.value)}
                    placeholder="you@example.com"
                    maxLength={160}
                    className="mt-1.5 w-full rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-canvas)] px-3.5 py-2.5 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:border-[var(--accent-primary)] focus:outline-none"
                  />
                </div>

                <div>
                  <label
                    htmlFor="feedback-subject"
                    className="block text-xs font-medium text-[var(--text-secondary)]"
                  >
                    Subject
                  </label>
                  <input
                    id="feedback-subject"
                    type="text"
                    value={subject}
                    onChange={(event) => setSubject(event.target.value)}
                    placeholder="Question, feedback, or support"
                    maxLength={200}
                    className="mt-1.5 w-full rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-canvas)] px-3.5 py-2.5 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:border-[var(--accent-primary)] focus:outline-none"
                  />
                </div>

                <div>
                  <label
                    htmlFor="feedback-message"
                    className="block text-xs font-medium text-[var(--text-secondary)]"
                  >
                    Message
                  </label>
                  <textarea
                    id="feedback-message"
                    required
                    rows={4}
                    value={message}
                    onChange={(event) => setMessage(event.target.value)}
                    placeholder="Write your message..."
                    maxLength={4000}
                    className="mt-1.5 w-full rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-canvas)] px-3.5 py-2.5 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:border-[var(--accent-primary)] focus:outline-none"
                  />
                </div>

                {status === "error" && (
                  <div className="rounded-lg border border-red-500/30 bg-red-500/10 p-3 text-xs text-red-600 dark:text-red-400">
                    <p>{errorMessage}</p>
                    <a
                      href={buildMailtoHref()}
                      className="mt-1.5 inline-flex items-center gap-1 font-medium underline"
                    >
                      <Mail className="h-3.5 w-3.5" aria-hidden="true" />
                      Send using your email app instead
                    </a>
                  </div>
                )}

                <button
                  type="submit"
                  disabled={status === "submitting"}
                  className="w-full rounded-lg bg-[var(--accent-primary)] px-4 py-2.5 text-sm font-semibold text-white dark:text-slate-950 transition-opacity hover:opacity-90 disabled:opacity-60"
                >
                  {status === "submitting" ? "Sending..." : "Send Message"}
                </button>
              </form>
            )}
          </div>
        </div>
      )}
    </>
  );
}

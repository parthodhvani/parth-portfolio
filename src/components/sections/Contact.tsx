import { ArrowUpRight, Check, Copy, Mail, Send } from "lucide-react";
import { useId, useState, type FormEvent } from "react";
import { profile } from "@/content/profile";
import { enabledSocialLinks } from "@/content/social-links";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { buttonClasses } from "@/components/ui/button-styles";
import { cn } from "@/lib/utils";

function CopyEmailButton() {
  const [state, setState] = useState<"idle" | "copied" | "failed">("idle");

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setState("copied");
    } catch {
      setState("failed");
    }
    window.setTimeout(() => setState("idle"), 2500);
  };

  return (
    <>
      <button type="button" onClick={copy} className={buttonClasses("secondary")}>
        {state === "copied" ? (
          <Check aria-hidden="true" className="size-4 text-accent" />
        ) : (
          <Copy aria-hidden="true" className="size-4" />
        )}
        {state === "copied" ? "Copied" : "Copy address"}
      </button>
      <span className="sr-only" role="status">
        {state === "copied" && "Email address copied to the clipboard."}
        {state === "failed" && "Could not copy automatically. The address is shown on screen."}
      </span>
    </>
  );
}

const fieldClasses =
  "mt-2 block w-full rounded-lg border border-line-strong bg-bg px-3.5 py-3 text-[0.95rem] text-fg placeholder:text-fg-subtle transition-colors focus:border-accent/60 focus:outline-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent aria-[invalid=true]:border-[#f87171]";

/**
 * There is no form backend: the form composes an email in the visitor's own mail app,
 * and says so, instead of pretending to send anything.
 */
function ComposeEmailForm() {
  const id = useId();
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [opened, setOpened] = useState(false);

  const onSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const name = String(data.get("name") ?? "").trim();
    const topic = String(data.get("topic") ?? "").trim();
    const message = String(data.get("message") ?? "").trim();

    const next: Record<string, string> = {};
    if (!name) next.name = "Please enter your name.";
    if (!message) next.message = "Please write a short message.";
    setErrors(next);
    if (Object.keys(next).length) {
      const first = event.currentTarget.querySelector<HTMLElement>(
        `[name="${Object.keys(next)[0]}"]`,
      );
      first?.focus();
      return;
    }

    const subject = topic ? `${topic}: message from ${name}` : `Message from ${name}`;
    const body = `${message}\n\n${name}`;
    window.location.href = `mailto:${profile.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    setOpened(true);
  };

  return (
    <form noValidate onSubmit={onSubmit} aria-describedby={`${id}-note`} className="space-y-5">
      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor={`${id}-name`} className="text-sm font-medium">
            Your name
          </label>
          <input
            id={`${id}-name`}
            name="name"
            autoComplete="name"
            required
            aria-invalid={Boolean(errors.name)}
            aria-describedby={errors.name ? `${id}-name-error` : undefined}
            className={fieldClasses}
          />
          {errors.name && (
            <p id={`${id}-name-error`} className="mt-1.5 text-xs text-[#fca5a5]">
              {errors.name}
            </p>
          )}
        </div>
        <div>
          <label htmlFor={`${id}-topic`} className="text-sm font-medium">
            Topic <span className="font-normal text-fg-subtle">(optional)</span>
          </label>
          <input
            id={`${id}-topic`}
            name="topic"
            placeholder="Role, project, question"
            className={fieldClasses}
          />
        </div>
      </div>
      <div>
        <label htmlFor={`${id}-message`} className="text-sm font-medium">
          Message
        </label>
        <textarea
          id={`${id}-message`}
          name="message"
          rows={5}
          required
          aria-invalid={Boolean(errors.message)}
          aria-describedby={errors.message ? `${id}-message-error` : undefined}
          className={cn(fieldClasses, "resize-y")}
        />
        {errors.message && (
          <p id={`${id}-message-error`} className="mt-1.5 text-xs text-[#fca5a5]">
            {errors.message}
          </p>
        )}
      </div>
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <p id={`${id}-note`} className="max-w-sm text-xs text-fg-subtle">
          This opens your email app with the message filled in. Nothing is sent or stored by this
          site.
        </p>
        <button type="submit" className={buttonClasses("primary", "shrink-0")}>
          <Send aria-hidden="true" className="size-4" /> Open in email app
        </button>
      </div>
      <p role="status" className="text-sm text-fg-muted">
        {opened && (
          <>
            Your email app should now be open with the message ready to send. If nothing happened,
            write to{" "}
            <a
              href={`mailto:${profile.email}`}
              className="text-accent underline underline-offset-4"
            >
              {profile.email}
            </a>
            .
          </>
        )}
      </p>
    </form>
  );
}

export function Contact() {
  return (
    <section
      id="contact"
      aria-labelledby="contact-title"
      className="section-pad relative isolate overflow-hidden border-t border-line"
    >
      <div
        aria-hidden="true"
        className="absolute bottom-[-20rem] left-1/2 -z-10 h-[36rem] w-[60rem] -translate-x-1/2 rounded-full bg-[radial-gradient(closest-side,rgb(45_212_191/0.09),transparent)] blur-2xl"
      />
      <div className="page-container">
        <SectionHeader
          index="08"
          label="Contact"
          id="contact-title"
          title={
            <>
              Hiring, or have a backend problem? <span className="text-fg-subtle">Let's talk.</span>
            </>
          }
          lede="Email is the quickest way to reach me. I'm glad to hear about roles, team projects and PHP, Laravel or WordPress work."
        />

        <div className="mt-14 grid gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-5" data-reveal>
            <p className="eyebrow">Email</p>
            <a
              href={`mailto:${profile.email}`}
              className="mt-3 inline-flex items-center gap-3 text-[clamp(1.05rem,0.8rem+1.4vw,1.6rem)] font-medium tracking-tight break-all transition-colors hover:text-accent"
            >
              <Mail aria-hidden="true" className="size-6 shrink-0 text-accent" />
              {profile.email}
            </a>
            <div className="mt-6 flex flex-wrap gap-3">
              <a href={`mailto:${profile.email}`} className={buttonClasses("primary")}>
                Send an email
              </a>
              <CopyEmailButton />
            </div>

            {enabledSocialLinks.length > 0 && (
              <>
                <p className="eyebrow mt-12">Elsewhere</p>
                <ul className="mt-3 space-y-2">
                  {enabledSocialLinks.map((link) => (
                    <li key={link.label}>
                      <a
                        href={link.href}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-2 text-fg-muted transition-colors hover:text-fg"
                      >
                        <span className="link-underline">
                          {link.label}: {link.href.replace(/^https?:\/\//, "")}
                        </span>
                        <ArrowUpRight aria-hidden="true" className="size-4" />
                        <span className="sr-only">(opens in a new tab)</span>
                      </a>
                    </li>
                  ))}
                </ul>
              </>
            )}

            <p className="eyebrow mt-12">Location</p>
            <p className="mt-3 text-fg-muted">{profile.location}</p>
          </div>

          <div
            className="rounded-xl border border-line bg-surface/70 p-6 sm:p-8 lg:col-span-7"
            data-reveal
            style={{ "--reveal-delay": 100 } as React.CSSProperties}
          >
            <h3 className="text-lg font-medium tracking-tight">Write a message</h3>
            <p className="mt-1 mb-6 text-sm text-fg-muted">
              Prefer a form? Fill this in and it becomes a ready-to-send email.
            </p>
            <ComposeEmailForm />
          </div>
        </div>
      </div>
    </section>
  );
}

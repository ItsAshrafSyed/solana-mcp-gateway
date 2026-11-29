import { useState } from "react";
import { submissionMailto } from "@/lib/submission";

export function SubmissionForm() {
  const [opened, setOpened] = useState(false);
  return (
    <>
      <div className="eyebrow">SHARE YOUR SERVER</div>
      <h2>Submit a server</h2>
      <p>
        Suggest a Solana MCP server for the directory. We review submissions
        before listing them.
      </p>
      <form
        className="submission-form"
        onSubmit={(event) => {
          event.preventDefault();
          const form = event.currentTarget;
          const data = new FormData(form);
          const name = String(data.get("name") ?? "");
          const url = String(data.get("url") ?? "");
          const description = String(data.get("description") ?? "");
          const contact = String(data.get("contact") ?? "");
          const urlInput = form.elements.namedItem("url");
          if (urlInput instanceof HTMLInputElement) {
            urlInput.setCustomValidity(
              /^https?:\/\//i.test(url)
                ? ""
                : "Enter an http:// or https:// project URL.",
            );
            if (!urlInput.reportValidity()) return;
          }
          window.location.assign(
            submissionMailto({ name, url, description, contact }),
          );
          setOpened(true);
        }}
      >
        <label>
          Server name
          <input
            name="name"
            required
            maxLength={100}
            autoComplete="off"
            placeholder="Your MCP server"
          />
        </label>
        <label>
          Project or documentation URL
          <input
            name="url"
            type="url"
            required
            maxLength={500}
            placeholder="https://github.com/your-project"
            onChange={(event) => event.currentTarget.setCustomValidity("")}
          />
        </label>
        <label>
          What does it do?
          <textarea
            name="description"
            required
            maxLength={1000}
            rows={4}
            placeholder="Describe its Solana tools, setup, and access requirements."
          />
        </label>
        <label>
          Your email
          <input
            name="contact"
            type="email"
            required
            maxLength={254}
            autoComplete="email"
            placeholder="you@example.com"
          />
        </label>
        <p className="submission-note">
          This opens a prefilled draft in your email app. Review and send it to
          complete your request.
        </p>
        <button className="submission-send" type="submit">
          Open email request ↗
        </button>
        {opened && (
          <p role="status">
            Your email app should open with the request. The submission is sent
            only after you send that email. If no app opened, set up a default
            email app and try again.
          </p>
        )}
      </form>
    </>
  );
}

import { useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { profile } from "../content/profile";

export default function ContactForm() {
  const [search] = useSearchParams();
  const [status, setStatus] = useState(search.get("sent") === "1" ? "Message sent. I will reply by email." : "");

  useEffect(() => {
    if (search.get("sent") === "1") setStatus("Message sent. I will reply by email.");
  }, [search]);

  async function onSubmit(event) {
    event.preventDefault();
    const form = event.currentTarget;
    setStatus("Sending.");
    try {
      const response = await fetch(form.action, {
        method: "POST",
        body: new FormData(form),
        headers: { Accept: "application/json" },
      });
      const result = await response.json();
      if (result.success) {
        form.reset();
        setStatus("Message sent. I will reply by email.");
      } else {
        setStatus("The form did not send. Email me directly.");
      }
    } catch (error) {
      setStatus("The form did not send. Email me directly.");
    }
  }

  return (
    <form action="https://api.web3forms.com/submit" method="POST" onSubmit={onSubmit}>
      <input type="hidden" name="access_key" value={profile.formKey} />
      <input type="hidden" name="subject" value="Portfolio note for Ayush Pratap Singh" />
      <input type="hidden" name="from_name" value="Portfolio" />
      <input type="hidden" name="redirect" value={`${profile.site}contact?sent=1`} />
      <div className="hp" aria-hidden="true">
        <label>
          Leave this empty
          <input type="checkbox" name="botcheck" tabIndex={-1} autoComplete="off" />
        </label>
      </div>
      <label>
        Name
        <input name="name" type="text" autoComplete="name" required maxLength={80} />
      </label>
      <label>
        Email
        <input name="email" type="email" autoComplete="email" required maxLength={120} />
      </label>
      <label>
        Message
        <textarea name="message" required maxLength={4000} />
      </label>
      <button className="button" type="submit">Send</button>
      <p role="status">{status}</p>
    </form>
  );
}

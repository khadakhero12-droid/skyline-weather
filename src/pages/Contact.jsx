import { useState } from "react";

const EMPTY = { name: "", email: "", message: "" };

export default function Contact() {
  const [form, setForm] = useState(EMPTY);
  const [sent, setSent] = useState(false);

  const handleChange = (e) =>
    setForm((f) => ({ ...f, [e.target.name]: e.target.value }));

  const handleSubmit = (e) => {
    e.preventDefault();
    // Demo only: no backend, so nothing is transmitted.
    setSent(true);
    setForm(EMPTY);
  };

  return (
    <>
      <h1>Contact</h1>
      <form className="form" onSubmit={handleSubmit}>
        <div className="field">
          <label htmlFor="name">Name</label>
          <input id="name" name="name" type="text" autoComplete="name"
                 value={form.name} onChange={handleChange} required />
        </div>
        <div className="field">
          <label htmlFor="email">Email</label>
          <input id="email" name="email" type="email" autoComplete="email"
                 value={form.email} onChange={handleChange} required />
        </div>
        <div className="field">
          <label htmlFor="message">Message</label>
          <textarea id="message" name="message" rows="5"
                    value={form.message} onChange={handleChange} required />
        </div>
        <button className="btn btn--primary" type="submit">Send message</button>
        {sent && <p role="status" className="success">Message received. This demo form doesn’t send data anywhere.</p>}
      </form>
    </>
  );
}

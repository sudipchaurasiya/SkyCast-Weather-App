import { useState } from "react";

function Contact() {
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(event) {
    event.preventDefault();

    const form = event.currentTarget;

    if (!form.reportValidity()) {
      return;
    }

    setSubmitted(true);
    form.reset();
  }

  return (
    <main className="content-page">
      <section className="page-heading">
        <p className="eyebrow">WE WOULD LOVE TO HEAR FROM YOU</p>
        <h1>Contact Us</h1>
        <p>
          Have a question or suggestion? Send us a message.
        </p>
      </section>

      <section className="contact-card">
        <h2>Send a Message</h2>

        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label htmlFor="name">Full Name</label>
            <input
              type="text"
              id="name"
              name="name"
              placeholder="Enter your name"
              autoComplete="name"
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="email">Email Address</label>
            <input
              type="email"
              id="email"
              name="email"
              placeholder="Enter your email"
              autoComplete="email"
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="message">Your Message</label>
            <textarea
              id="message"
              name="message"
              rows="6"
              placeholder="Write your message here..."
              required
            />
          </div>

          <button type="submit" className="submit-button">
            Send Message
          </button>
        </form>

        {submitted && (
          <p className="success-message" role="status">
            Thank you! Your message has been submitted successfully.
          </p>
        )}

        <p className="form-note">
          This is a frontend demonstration. Messages are not
          sent to a server or email address.
        </p>
      </section>
    </main>
  );
}

export default Contact;

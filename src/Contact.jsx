import { useState } from "react";

export default function Contact() {
    const [status, setStatus] = useState("");

    function handleSubmit(event) {
        event.preventDefault();
        setStatus("This form is a demo. Message delivery is not connected yet.");
    }

    return (
        <main className="contact-page">
            <h1>Contact Us</h1>
            <p>Have a question or feedback about our weather app?</p>
            <p id="contact-notice">Demo form: messages cannot be sent yet.</p>
            <form className="contact-form" onSubmit={handleSubmit} aria-describedby="contact-notice">
                <label htmlFor="contact-name">Name</label>
                <input id="contact-name" name="name" type="text" autoComplete="name" required />
                <label htmlFor="contact-email">Email</label>
                <input id="contact-email" name="email" type="email" autoComplete="email" required />
                <label htmlFor="contact-message">Message</label>
                <textarea id="contact-message" name="message" rows={5} required />
                <button type="submit">Send Message</button>
                <p role="status">{status}</p>
            </form>
        </main>
    );
}

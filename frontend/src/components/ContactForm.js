import { useState } from "react";
import axios from "axios";
import "./ContactFormStyles.css";

function ContactForm() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });
  const [status, setStatus] = useState("");

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus("Sending...");

    try {
      await axios.post("http://localhost:5000/api/contact", formData);
      setStatus("Message sent successfully!");
      setFormData({ name: "", email: "", subject: "", message: "" });
    } catch (err) {
      console.error(err);
      setStatus("Failed to send message.");
    }
  };

  return (
    <div className="form-container">
      <h1>Send a message to us!</h1>
      <form onSubmit={handleSubmit}>
        <input name="name" placeholder="Name" value={formData.name} onChange={handleChange} />
        <input name="email" placeholder="Email" value={formData.email} onChange={handleChange} />
        <input name="subject" placeholder="Subject" value={formData.subject} onChange={handleChange} />
        <textarea name="message" placeholder="Message" rows="4" value={formData.message} onChange={handleChange}></textarea>
        <button type="submit">Send Message</button>
        <p>{status}</p>
      </form>
    </div>
  );
}

export default ContactForm;


import Navbar from "./Navbar.";
import { useState } from "react";
import axios from "axios";

function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: ""
  });

  const [status, setStatus] = useState("");

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      await axios.post("http://localhost:5000/api/contact", formData);
      setStatus("Message sent successfully!");
      setFormData({ name: "", email: "", message: "" });
    } catch (err) {
      setStatus("Something went wrong. Please try again.");
    }
  };

  return (
    <div className="px-10 md:px-20 bg-gray-50 min-h-screen text-black">
      <Navbar />

      <div className="max-w-4xl mx-auto mt-12">
        <div className="bg-white p-10 md:p-16 rounded-2xl shadow-lg">
          <h1 className="text-3xl md:text-4xl font-semibold text-center mb-6">
            Contact Us
          </h1>

          <p className="text-lg text-gray-700 text-center mb-10">
            Have questions or feedback? We'd love to hear from you.
          </p>

          <form onSubmit={handleSubmit} className="flex flex-col gap-6">
            <input
              type="text"
              name="name"
              placeholder="Your Name"
              value={formData.name}
              onChange={handleChange}
              required
              className="border border-gray-300 rounded-lg px-4 py-3 text-lg focus:outline-none focus:ring-2 focus:ring-gray-400"
            />

            <input
              type="email"
              name="email"
              placeholder="Your Email"
              value={formData.email}
              onChange={handleChange}
              required
              className="border border-gray-300 rounded-lg px-4 py-3 text-lg focus:outline-none focus:ring-2 focus:ring-gray-400"
            />

            <textarea
              name="message"
              placeholder="Your Message"
              rows="5"
              value={formData.message}
              onChange={handleChange}
              required
              className="border border-gray-300 rounded-lg px-4 py-3 text-lg focus:outline-none focus:ring-2 focus:ring-gray-400"
            />

            <button
              type="submit"
              className="bg-black text-white text-lg py-3 rounded-lg hover:bg-gray-800 transition"
            >
              Send Message
            </button>

            {status && (
              <p className="text-center text-green-600 font-medium">
                {status}
              </p>
            )}
          </form>
        </div>
      </div>
    </div>
  );
}

export default Contact;

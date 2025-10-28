// src/components/EventPlanner.jsx
import React, { useState } from "react";
import "./EventPlanner.css";

export default function EventPlanner() {
  const eventGroups = [
    {
      title: "Social Events:",
      items: [
        "Birthday parties",
        "Anniversary celebrations",
        "Wedding receptions",
        "Baby showers",
        "Graduation parties",
        "Family reunions",
      ],
    },
    {
      title: "Entertainment Events:",
      items: [
        "Concerts",
        "Music festivals",
        "Film screenings",
        "Comedy shows",
        "Art exhibitions",
        "Cultural events",
      ],
    },
    {
      title: "Community Events:",
      items: [
        "Fundraising events",
        "Charity galas",
        "Volunteer drives",
        "Neighborhood block parties",
        "Community festivals",
        "Cultural celebrations",
      ],
    },
  ];

  const features = [
    "Customized event planning solutions",
    "Vendor coordination and negotiation",
    "Creative theme design and decoration",
    "Event budgeting and logistics management",
    "Day-of coordination and support",
  ];

  const testimonials = [
    {
      name: "Maria C.",
      text: "Our wedding was perfect thanks to Event Planner! They handled every detail beautifully.",
    },
    {
      name: "John D.",
      text: "Professional and stress-free — our corporate event ran smoothly from start to finish.",
    },
    {
      name: "Aisha L.",
      text: "Great attention to detail and an eye for design. Our fundraiser looked stunning!",
    },
  ];

  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });
  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Contact form submitted:", form);
    alert("Message submitted! Check console for details.");
    setForm({ name: "", email: "", message: "" });
  };

  return (
    <div className="event-planner-container">
      {/* HEADER / DESCRIPTION */}
      <header className="ep-header">
        <h1>Welcome to Event Planner</h1>
        <p>
          Plan and organize your events effortlessly with Event Planner. From birthdays to corporate meetings,
          we've got you covered.
        </p>
        <button className="get-started-button">Get Started</button>
      </header>

      {/* EVENT CATEGORIES */}
      <section className="events_categories">
        {eventGroups.map((group, idx) => (
          <div key={idx} className="event-box">
            <h2>{group.title}</h2>
            <ul>
              {group.items.map((item, i) => (
                <li key={i}>{item}</li>
              ))}
            </ul>
          </div>
        ))}
      </section>

      {/* FEATURES SECTION */}
      <section className="features">
        <h1>Our Features</h1>
        <ul>
          {features.map((feature, i) => (
            <li key={i}>{feature}</li>
          ))}
        </ul>
      </section>

      {/* TESTIMONIALS SECTION */}
      <section className="testimonials">
        <h1>What Our Clients Say</h1>
        <div className="testimonials-list">
          {testimonials.map((t, idx) => (
            <div key={idx} className="testimonial">
              <p>"{t.text}"</p>
              <h3>- {t.name}</h3>
            </div>
          ))}
        </div>
      </section>

      {/* CONTACT SECTION */}
      <section className="contact">
        <h2>Contact Us</h2>
        <form onSubmit={handleSubmit} className="contact-form">
          <input
            name="name"
            placeholder="Name"
            value={form.name}
            onChange={handleChange}
            required
          />
          <input
            name="email"
            type="email"
            placeholder="Email"
            value={form.email}
            onChange={handleChange}
            required
          />
          <textarea
            name="message"
            placeholder="Message"
            rows="5"
            value={form.message}
            onChange={handleChange}
            required
          />
          <button type="submit">Send</button>
        </form>
      </section>

      <footer className="ep-footer">
        <p>© {new Date().getFullYear()} Event Planner — All Rights Reserved</p>
      </footer>
    </div>
  );
}

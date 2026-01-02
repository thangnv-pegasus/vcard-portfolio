'use client';

import { useState, FormEvent } from 'react';
import { IoSend } from 'react-icons/io5';

interface ContactProps {
  mapUrl?: string;
}

export default function Contact({ mapUrl }: ContactProps) {
  const [formData, setFormData] = useState({
    fullname: '',
    email: '',
    message: '',
  });

  const [isValid, setIsValid] = useState(false);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));

    // Check if form is valid
    const form = e.target.form;
    if (form) {
      setIsValid(form.checkValidity());
    }
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    console.log('Form submitted:', formData);
    // Add your form submission logic here
    alert('Message sent successfully!');
    setFormData({ fullname: '', email: '', message: '' });
    setIsValid(false);
  };

  return (
    <article className="contact active" data-page="contact">
      <header>
        <h2 className="h2 article-title">Contact</h2>
      </header>

      {mapUrl && (
        <section className="mapbox" data-mapbox>
          <figure>
            <iframe
              src={mapUrl}
              width="400"
              height="300"
              loading="lazy"
              title="Google Maps"
            ></iframe>
          </figure>
        </section>
      )}

      <section className="contact-form">
        <h3 className="h3 form-title">Contact Form</h3>

        <form onSubmit={handleSubmit} className="form" data-form>
          <div className="input-wrapper">
            <input
              type="text"
              name="fullname"
              className="form-input"
              placeholder="Full name"
              required
              value={formData.fullname}
              onChange={handleChange}
              data-form-input
            />

            <input
              type="email"
              name="email"
              className="form-input"
              placeholder="Email address"
              required
              value={formData.email}
              onChange={handleChange}
              data-form-input
            />
          </div>

          <textarea
            name="message"
            className="form-input"
            placeholder="Your Message"
            required
            value={formData.message}
            onChange={handleChange}
            data-form-input
          ></textarea>

          <button
            className="form-btn"
            type="submit"
            disabled={!isValid}
            data-form-btn
          >
            <IoSend />
            <span>Send Message</span>
          </button>
        </form>
      </section>
    </article>
  );
}

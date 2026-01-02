'use client';

import Image from 'next/image';
import { useState } from 'react';

interface Service {
  icon: string;
  title: string;
  description: string;
}

interface Testimonial {
  avatar: string;
  name: string;
  text: string;
}

interface Client {
  logo: string;
  name: string;
  url?: string;
}

interface AboutProps {
  aboutText: string[];
  services: Service[];
  testimonials: Testimonial[];
  clients: Client[];
}

export default function About({
  aboutText,
  services,
  testimonials,
  clients,
}: AboutProps) {
  const [modalData, setModalData] = useState<Testimonial | null>(null);

  const openModal = (testimonial: Testimonial) => {
    setModalData(testimonial);
  };

  const closeModal = () => {
    setModalData(null);
  };

  return (
    <article className="about active" data-page="about">
      <header>
        <h2 className="h2 article-title">About me</h2>
      </header>

      <section className="about-text">
        {aboutText.map((paragraph, index) => (
          <p key={index}>{paragraph}</p>
        ))}
      </section>

      {/* Services */}
      <section className="service">
        <h3 className="h3 service-title">What i&apos;m doing</h3>

        <ul className="service-list">
          {services.map((service, index) => (
            <li className="service-item" key={index}>
              <div className="service-icon-box">
                <Image
                  src={service.icon}
                  alt={`${service.title} icon`}
                  width={40}
                  height={40}
                />
              </div>

              <div className="service-content-box">
                <h4 className="h4 service-item-title">{service.title}</h4>

                <p className="service-item-text">{service.description}</p>
              </div>
            </li>
          ))}
        </ul>
      </section>

      {/* Testimonials */}
      <section className="testimonials">
        <h3 className="h3 testimonials-title">Testimonials</h3>

        <ul className="testimonials-list has-scrollbar">
          {testimonials.map((testimonial, index) => (
            <li className="testimonials-item" key={index}>
              <div
                className="content-card"
                onClick={() => openModal(testimonial)}
                data-testimonials-item
              >
                <figure className="testimonials-avatar-box">
                  <Image
                    src={testimonial.avatar}
                    alt={testimonial.name}
                    width={60}
                    height={60}
                    data-testimonials-avatar
                  />
                </figure>

                <h4 className="h4 testimonials-item-title" data-testimonials-title>
                  {testimonial.name}
                </h4>

                <div className="testimonials-text" data-testimonials-text>
                  <p>{testimonial.text}</p>
                </div>
              </div>
            </li>
          ))}
        </ul>
      </section>

      {/* Testimonials Modal */}
      {modalData && (
        <div className="modal-container active" data-modal-container>
          <div className="overlay active" onClick={closeModal} data-overlay></div>

          <section className="testimonials-modal">
            <button className="modal-close-btn" onClick={closeModal} data-modal-close-btn>
              <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 512 512">
                <path fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="32" d="M368 368L144 144M368 144L144 368"/>
              </svg>
            </button>
            <div className="modal-img-wrapper">
              <figure className="modal-avatar-box">
                <Image
                  src={modalData.avatar}
                  alt={modalData.name}
                  width={80}
                  height={80}
                  data-modal-img
                />
              </figure>

              <Image
                src="/images/icon-quote.svg"
                alt="quote icon"
                width={40}
                height={40}
              />
            </div>

            <div className="modal-content">
              <h4 className="h3 modal-title" data-modal-title>
                {modalData.name}
              </h4>

              <time dateTime="2021-06-14">14 June, 2021</time>

              <div data-modal-text>
                <p>{modalData.text}</p>
              </div>
            </div>
          </section>
        </div>
      )}

      {/* Clients */}
      <section className="clients">
        <h3 className="h3 clients-title">Clients</h3>

        <ul className="clients-list has-scrollbar">
          {clients.map((client, index) => (
            <li className="clients-item" key={index}>
              <a href={client.url || '#'}>
                <Image
                  src={client.logo}
                  alt={client.name}
                  width={120}
                  height={60}
                />
              </a>
            </li>
          ))}
        </ul>
      </section>
    </article>
  );
}

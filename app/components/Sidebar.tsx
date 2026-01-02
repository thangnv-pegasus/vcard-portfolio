'use client';

import Image from 'next/image';
import { useState } from 'react';
import { 
  IoChevronDown, 
  IoMailOutline, 
  IoPhonePortraitOutline, 
  IoCalendarOutline, 
  IoLocationOutline,
  IoLogoFacebook,
  IoLogoTwitter,
  IoLogoInstagram
} from 'react-icons/io5';

interface SidebarProps {
  name: string;
  title: string;
  avatar: string;
  email: string;
  phone: string;
  birthday: string;
  location: string;
  socialLinks: {
    facebook?: string;
    twitter?: string;
    instagram?: string;
  };
}

export default function Sidebar({
  name,
  title,
  avatar,
  email,
  phone,
  birthday,
  location,
  socialLinks,
}: SidebarProps) {
  const [isActive, setIsActive] = useState(false);

  return (
    <aside className={`sidebar ${isActive ? 'active' : ''}`} data-sidebar>
      <div className="sidebar-info">
        <figure className="avatar-box">
          <Image src={avatar} alt={name} width={80} height={80} />
        </figure>

        <div className="info-content">
          <h1 className="name" title={name}>
            {name}
          </h1>

          <p className="title">{title}</p>
        </div>

        <button
          className="info_more-btn"
          onClick={() => setIsActive(!isActive)}
          data-sidebar-btn
        >
          <span>Show Contacts</span>

          <IoChevronDown />
        </button>
      </div>

      <div className="sidebar-info_more">
        <div className="separator"></div>

        <ul className="contacts-list">
          <li className="contact-item">
            <div className="icon-box">
              <IoMailOutline />
            </div>

            <div className="contact-info">
              <p className="contact-title">Email</p>

              <a href={`mailto:${email}`} className="contact-link">
                {email}
              </a>
            </div>
          </li>

          <li className="contact-item">
            <div className="icon-box">
              <IoPhonePortraitOutline />
            </div>

            <div className="contact-info">
              <p className="contact-title">Phone</p>

              <a href={`tel:${phone}`} className="contact-link">
                {phone}
              </a>
            </div>
          </li>

          <li className="contact-item">
            <div className="icon-box">
              <IoCalendarOutline />
            </div>

            <div className="contact-info">
              <p className="contact-title">Birthday</p>

              <time dateTime={birthday}>{new Date(birthday).toLocaleDateString('en-US', {
                year: 'numeric',
                month: 'long',
                day: 'numeric'
              })}</time>
            </div>
          </li>

          <li className="contact-item">
            <div className="icon-box">
              <IoLocationOutline />
            </div>

            <div className="contact-info">
              <p className="contact-title">Location</p>

              <address>{location}</address>
            </div>
          </li>
        </ul>

        <div className="separator"></div>

        <ul className="social-list">
          {socialLinks.facebook && (
            <li className="social-item">
              <a href={socialLinks.facebook} className="social-link">
                <IoLogoFacebook />
              </a>
            </li>
          )}

          {socialLinks.twitter && (
            <li className="social-item">
              <a href={socialLinks.twitter} className="social-link">
                <IoLogoTwitter />
              </a>
            </li>
          )}

          {socialLinks.instagram && (
            <li className="social-item">
              <a href={socialLinks.instagram} className="social-link">
                <IoLogoInstagram />
              </a>
            </li>
          )}
        </ul>
      </div>
    </aside>
  );
}

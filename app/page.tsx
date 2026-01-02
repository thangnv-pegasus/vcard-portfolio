'use client';

import { useState } from 'react';
import Sidebar from './components/Sidebar';
import Navbar from './components/Navbar';
import About from './components/About';
import Resume from './components/Resume';
import Portfolio from './components/Portfolio';
import Blog from './components/Blog';
import Contact from './components/Contact';

export default function Home() {
  const [activePage, setActivePage] = useState('about');

  const sidebarData = {
    name: 'Richard Hanrick',
    title: 'Web developer',
    avatar: '/images/my-avatar.png',
    email: 'richard@example.com',
    phone: '+1 (213) 352-2795',
    birthday: '1982-06-23',
    location: 'Sacramento, California, USA',
    socialLinks: {
      facebook: '#',
      twitter: '#',
      instagram: '#',
    },
  };

  const aboutData = {
    aboutText: [
      "I'm Creative Director and UI/UX Designer from Sydney, Australia, working in web development and print media. I enjoy turning complex problems into simple, beautiful and intuitive designs.",
      "My job is to build your website so that it is functional and user-friendly but at the same time attractive. Moreover, I add personal touch to your product and make sure that is eye-catching and easy to use. My aim is to bring across your message and identity in the most creative way. I created web design for many famous brand companies.",
    ],
    services: [
      {
        icon: '/images/icon-design.svg',
        title: 'Web design',
        description: 'The most modern and high-quality design made at a professional level.',
      },
      {
        icon: '/images/icon-dev.svg',
        title: 'Web development',
        description: 'High-quality development of sites at the professional level.',
      },
      {
        icon: '/images/icon-app.svg',
        title: 'Mobile apps',
        description: 'Professional development of applications for iOS and Android.',
      },
      {
        icon: '/images/icon-photo.svg',
        title: 'Photography',
        description: 'I make high-quality photos of any category at a professional level.',
      },
    ],
    testimonials: [
      {
        avatar: '/images/avatar-1.png',
        name: 'Daniel lewis',
        text: "Richard was hired to create a corporate identity. We were very pleased with the work done. She has a lot of experience and is very concerned about the needs of client. Lorem ipsum dolor sit amet, ullamcous cididt consectetur adipiscing elit, seds do et eiusmod tempor incididunt ut laborels dolore magnarels alia.",
      },
      {
        avatar: '/images/avatar-2.png',
        name: 'Jessica miller',
        text: "Richard was hired to create a corporate identity. We were very pleased with the work done. She has a lot of experience and is very concerned about the needs of client. Lorem ipsum dolor sit amet, ullamcous cididt consectetur adipiscing elit, seds do et eiusmod tempor incididunt ut laborels dolore magnarels alia.",
      },
      {
        avatar: '/images/avatar-3.png',
        name: 'Emily evans',
        text: "Richard was hired to create a corporate identity. We were very pleased with the work done. She has a lot of experience and is very concerned about the needs of client. Lorem ipsum dolor sit amet, ullamcous cididt consectetur adipiscing elit, seds do et eiusmod tempor incididunt ut laborels dolore magnarels alia.",
      },
      {
        avatar: '/images/avatar-4.png',
        name: 'Henry william',
        text: "Richard was hired to create a corporate identity. We were very pleased with the work done. She has a lot of experience and is very concerned about the needs of client. Lorem ipsum dolor sit amet, ullamcous cididt consectetur adipiscing elit, seds do et eiusmod tempor incididunt ut laborels dolore magnarels alia.",
      },
    ],
    clients: [
      { logo: '/images/logo-1-color.png', name: 'Client 1', url: '#' },
      { logo: '/images/logo-2-color.png', name: 'Client 2', url: '#' },
      { logo: '/images/logo-3-color.png', name: 'Client 3', url: '#' },
      { logo: '/images/logo-4-color.png', name: 'Client 4', url: '#' },
      { logo: '/images/logo-5-color.png', name: 'Client 5', url: '#' },
      { logo: '/images/logo-6-color.png', name: 'Client 6', url: '#' },
    ],
  };

  const resumeData = {
    education: [
      {
        title: 'University school of the arts',
        period: '2007 — 2008',
        description: 'Nemo enims ipsam voluptatem, blanditiis praesentium voluptum delenit atque corrupti, quos dolores et quas molestias exceptur.',
      },
      {
        title: 'New york academy of art',
        period: '2006 — 2007',
        description: 'Ratione voluptatem sequi nesciunt, facere quisquams facere menda ossimus, omnis voluptas assumenda est omnis..',
      },
      {
        title: 'High school of art and design',
        period: '2002 — 2004',
        description: 'Duis aute irure dolor in reprehenderit in voluptate, quila voluptas mag odit aut fugit, sed consequuntur magni dolores eos.',
      },
    ],
    experience: [
      {
        title: 'Creative director',
        period: '2015 — Present',
        description: 'Nemo enim ipsam voluptatem blanditiis praesentium voluptum delenit atque corrupti, quos dolores et qvuas molestias exceptur.',
      },
      {
        title: 'Art director',
        period: '2013 — 2015',
        description: 'Nemo enims ipsam voluptatem, blanditiis praesentium voluptum delenit atque corrupti, quos dolores et quas molestias exceptur.',
      },
      {
        title: 'Web designer',
        period: '2010 — 2013',
        description: 'Nemo enims ipsam voluptatem, blanditiis praesentium voluptum delenit atque corrupti, quos dolores et quas molestias exceptur.',
      },
    ],
    skills: [
      { name: 'Web design', percentage: 80 },
      { name: 'Graphic design', percentage: 70 },
      { name: 'Branding', percentage: 90 },
      { name: 'WordPress', percentage: 50 },
    ],
  };

  const portfolioData = {
    projects: [
      { title: 'Finance', category: 'Web development', image: '/images/project-1.jpg', url: '#' },
      { title: 'Orizon', category: 'Web development', image: '/images/project-2.png', url: '#' },
      { title: 'Fundo', category: 'Web design', image: '/images/project-3.jpg', url: '#' },
      { title: 'Brawlhalla', category: 'Applications', image: '/images/project-4.png', url: '#' },
      { title: 'DSM.', category: 'Web design', image: '/images/project-5.png', url: '#' },
      { title: 'MetaSpark', category: 'Web design', image: '/images/project-6.png', url: '#' },
      { title: 'Summary', category: 'Web development', image: '/images/project-7.png', url: '#' },
      { title: 'Task Manager', category: 'Applications', image: '/images/project-8.jpg', url: '#' },
      { title: 'Arrival', category: 'Web development', image: '/images/project-9.png', url: '#' },
    ],
  };

  const blogData = {
    posts: [
      {
        title: 'Design conferences in 2022',
        category: 'Design',
        date: '2022-02-23',
        image: '/images/blog-1.jpg',
        excerpt: 'Veritatis et quasi architecto beatae vitae dicta sunt, explicabo.',
        url: '#',
      },
      {
        title: 'Best fonts every designer',
        category: 'Design',
        date: '2022-02-23',
        image: '/images/blog-2.jpg',
        excerpt: 'Sed ut perspiciatis, nam libero tempore, cum soluta nobis est eligendi.',
        url: '#',
      },
      {
        title: 'Design digest #80',
        category: 'Design',
        date: '2022-02-23',
        image: '/images/blog-3.jpg',
        excerpt: 'Excepteur sint occaecat cupidatat no proident, quis nostrum exercitationem ullam corporis suscipit.',
        url: '#',
      },
      {
        title: 'UI interactions of the week',
        category: 'Design',
        date: '2022-02-23',
        image: '/images/blog-4.jpg',
        excerpt: 'Enim ad minim veniam, consectetur adipiscing elit, quis nostrud exercitation ullamco laboris nisi.',
        url: '#',
      },
      {
        title: 'The forgotten art of spacing',
        category: 'Design',
        date: '2022-02-23',
        image: '/images/blog-5.jpg',
        excerpt: 'Maxime placeat, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.',
        url: '#',
      },
      {
        title: 'Design digest #79',
        category: 'Design',
        date: '2022-02-23',
        image: '/images/blog-6.jpg',
        excerpt: 'Optio cumque nihil impedit uo minus quod maxime placeat, velit esse cillum.',
        url: '#',
      },
    ],
  };

  const contactData = {
    mapUrl: 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d199666.5651251294!2d-121.58334177520186!3d38.56165006739519!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x809ac672b28397f9%3A0x921f6aaa74197fdb!2sSacramento%2C%20CA%2C%20USA!5e0!3m2!1sen!2sbd!4v1647608789441!5m2!1sen!2sbd',
  };

  return (
    <main>
      <Sidebar {...sidebarData} />

      <div className="main-content">
        <Navbar activePage={activePage} onNavigate={setActivePage} />

        {activePage === 'about' && <About {...aboutData} />}
        {activePage === 'resume' && <Resume {...resumeData} />}
        {activePage === 'portfolio' && <Portfolio {...portfolioData} />}
        {activePage === 'blog' && <Blog {...blogData} />}
        {activePage === 'contact' && <Contact {...contactData} />}
      </div>
    </main>
  );
}

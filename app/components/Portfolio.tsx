'use client';

import Image from 'next/image';
import { useState } from 'react';
import { IoChevronDown, IoEyeOutline } from 'react-icons/io5';

interface Project {
  title: string;
  category: string;
  image: string;
  url?: string;
}

interface PortfolioProps {
  projects: Project[];
}

export default function Portfolio({ projects }: PortfolioProps) {
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [isSelectOpen, setIsSelectOpen] = useState(false);

  const categories = ['All', 'Web design', 'Applications', 'Web development'];

  const filterProjects = (category: string) => {
    if (category === 'all') return projects;
    return projects.filter(
      (project) => project.category.toLowerCase() === category.toLowerCase()
    );
  };

  const filteredProjects = filterProjects(selectedCategory);

  return (
    <article className="portfolio active" data-page="portfolio">
      <header>
        <h2 className="h2 article-title">Portfolio</h2>
      </header>

      <section className="projects">
        <ul className="filter-list">
          {categories.map((category) => (
            <li className="filter-item" key={category}>
              <button
                className={
                  selectedCategory === category.toLowerCase() ? 'active' : ''
                }
                onClick={() => setSelectedCategory(category.toLowerCase())}
                data-filter-btn
              >
                {category}
              </button>
            </li>
          ))}
        </ul>

        <div className="filter-select-box">
          <button
            className={`filter-select ${isSelectOpen ? 'active' : ''}`}
            onClick={() => setIsSelectOpen(!isSelectOpen)}
            data-select
          >
            <div className="select-value" data-selecct-value>
              {selectedCategory.charAt(0).toUpperCase() + selectedCategory.slice(1)}
            </div>

            <div className="select-icon">
              <IoChevronDown />
            </div>
          </button>

          <ul className="select-list">
            {categories.map((category) => (
              <li className="select-item" key={category}>
                <button
                  onClick={() => {
                    setSelectedCategory(category.toLowerCase());
                    setIsSelectOpen(false);
                  }}
                  data-select-item
                >
                  {category}
                </button>
              </li>
            ))}
          </ul>
        </div>

        <ul className="project-list">
          {filteredProjects.map((project, index) => (
            <li
              className="project-item active"
              data-filter-item
              data-category={project.category}
              key={index}
            >
              <a href={project.url || '#'}>
                <figure className="project-img">
                  <div className="project-item-icon-box">
                    <IoEyeOutline />
                  </div>

                  <Image
                    src={project.image}
                    alt={project.title}
                    width={400}
                    height={300}
                    loading="lazy"
                  />
                </figure>

                <h3 className="project-title">{project.title}</h3>

                <p className="project-category">{project.category}</p>
              </a>
            </li>
          ))}
        </ul>
      </section>
    </article>
  );
}

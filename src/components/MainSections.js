import React, { useEffect, useState } from 'react';
import './MainSection.css'; // Import MainContent specific styles
import { FaLinkedin, FaGithub, FaDownload } from 'react-icons/fa';

const MainContent = () => {
    // Inside the component function
  const [role, setRole] = useState('Associate Software Engineer');

  useEffect(() => {
    const titles = ['Associate Software Engineer', 'React.js Developer'];
    let index = 0;

    const interval = setInterval(() => {
      index = (index + 1) % titles.length;
      setRole(titles[index]);
    }, 2000); // Change every 2 seconds

    return () => clearInterval(interval); // Cleanup on unmount
  }, []);
    return (
        <main className="main-content-wrapper">

            {/* Hero/About Section */}
            <section id="about" className="section-about">
                <div className="text-center">
                    <h1 className="about-title">Shaik Saleem</h1>
                    <p className="about-subtitle fading-role">{role}</p>
                    <p className="about-summary">
                        Results-driven Front-End Developer with over 1 year of hands-on experience in building modern, responsive web applications using <strong>React.js</strong>, JavaScript, HTML5, and CSS3. Adept at developing dynamic user interfaces, integrating RESTful APIs, and collaborating effectively in Agile teams to deliver high-quality features. Passionate about writing clean, maintainable code, promoting component reusability, and continuously optimizing application performance.
                    </p>
                    <div className="about-links">
                        <a href="https://www.linkedin.com/in/shaiksaleem358" target="_blank" rel="noopener noreferrer" className="about-link">
                            <FaLinkedin className="icon" /> LinkedIn
                        </a>
                        <a href="https://github.com/Shaik-Saleem283" target="_blank" rel="noopener noreferrer" className="about-link">
                            <FaGithub className="icon" /> GitHub
                        </a>
                        <a href="/Shaik Saleem Resume.pdf" download className="about-link">
                            <FaDownload className="icon" /> Download Resume
                        </a>
                    </div>
                </div>
            </section>

            {/* Experience Section */}
            <section id="experience" className="section-experience">
                <h2 className="section-title">Work Experience</h2>
                <div className="timeline-container">
                    {/* KHKR Innovators */}
                    <div className="timeline-item">
                        <h3 className="timeline-title">Associate Software Engineer</h3>
                        <p className="timeline-company">KHKR Innovators Tech Solutions – Hyderabad, India</p>
                        <p className="timeline-date">January 2025 – Present</p>
                        <ul className="timeline-description-list">
                            <li>Developed and maintained responsive UI components for a client-facing business dashboard using <strong>React.js, CSS, and Material-UI</strong>, resulting in a 25% increase in page interaction and usability.</li>
                            <li>Integrated multiple RESTful APIs to fetch and display real-time data, improving user efficiency and reducing page data load times by 20%.</li>
                            <li>Collaborated effectively with backend developers and UX/UI designers in an Agile Scrum environment to successfully launch 6+ new features on schedule.</li>
                            <li>Improved application performance by implementing lazy loading, optimizing state handling, and reducing DOM re-renders, achieving a 30% reduction in initial load time.</li>
                            <li>Conducted peer code reviews to maintain clean code standards and mentored junior interns on React component design and debugging techniques.</li>
                        </ul>
                    </div>
                    {/* KodNest Internship */}
                    <div className="timeline-item">
                        <h3 className="timeline-title">Full Stack Developer Intern</h3>
                        <p className="timeline-company">KodNest Technologies</p>
                        <p className="timeline-date">Jan 2024 – July 2024</p>
                        <ul className="timeline-description-list">
                            <li>Participated in hands-on development projects involving both front-end and back-end tasks.</li>
                            <li>Gained practical exposure to HTML, CSS, JavaScript, and Spring Boot.</li>
                            <li>Built basic CRUD applications and explored REST API integration workflows.</li>
                        </ul>
                    </div>
                </div>
            </section>

            {/* Skills Section */}
            <section id="skills" className="section-skills">
                <h2 className="section-title">Technical Skills</h2>
                <div className="skills-grid">
                    <div className="skill-card">
                        <h3 className="skill-category-title">Front-End</h3>
                        <div className="skill-tags">
                            <span className="skill-tag skill-tag-blue">React.js</span>
                            <span className="skill-tag skill-tag-purple">Bootstrap</span>
                            <span className="skill-tag skill-tag-indigo">Material-UI</span>
                        </div>
                    </div>
                    <div className="skill-card">
                        <h3 className="skill-category-title">Languages</h3>
                        <div className="skill-tags">
                            <span className="skill-tag skill-tag-yellow">JavaScript</span>
                            <span className="skill-tag skill-tag-orange">HTML5</span>
                            <span className="skill-tag skill-tag-blue">CSS3</span>
                            <span className="skill-tag skill-tag-red">Core Java</span>
                        </div>
                    </div>
                    <div className="skill-card">
                        <h3 className="skill-category-title">Tools & Technologies</h3>
                        <div className="skill-tags">
                            <span className="skill-tag skill-tag-slate">Git</span>
                            <span className="skill-tag skill-tag-slate">npm</span>
                            <span className="skill-tag skill-tag-slate">VS Code</span>
                            <span className="skill-tag skill-tag-slate">Postman</span>
                        </div>
                    </div>
                    <div className="skill-card skill-card-full-width">
                        <h3 className="skill-category-title">Core Concepts & Other Skills</h3>
                        <div className="skill-tags">
                            <span className="skill-tag skill-tag-green">Responsive Design</span>
                            <span className="skill-tag skill-tag-green">State Management</span>
                            <span className="skill-tag skill-tag-green">Component Lifecycle</span>
                            <span className="skill-tag skill-tag-green">DOM Manipulation</span>
                            <span className="skill-tag skill-tag-teal">Performance Optimization</span>
                            <span className="skill-tag skill-tag-teal">Cross-browser Compatibility</span>
                            <span className="skill-tag skill-tag-teal">Debugging</span>
                            <span className="skill-tag skill-tag-cyan">MySQL</span>
                        </div>
                    </div>
                </div>
            </section>

            {/* Projects Section */}
            <section id="projects" className="section-projects">
                <h2 className="section-title">Projects</h2>
                <div className="project-card">
                    <div className="project-card-content">
                        <h3 className="project-title">Personal Portfolio Website</h3>
                        <p className="project-subtitle">React.js Project</p>
                        <p className="project-description">A dynamic single-page portfolio showcasing personal projects, skills, and a contact form.</p>
                        <div className="project-features">
                            <h4 className="project-features-title">Key Features:</h4>
                            <ul className="project-features-list">
                                <li>Built reusable React components and responsive layouts using CSS.</li>
                                <li>Implemented a client-side contact form for user inquiries.</li>
                                <li>Showcased detailed project cards with filtering capabilities for easy navigation.</li>
                            </ul>
                        </div>
                        <div className="project-technologies">
                            <h4 className="project-technologies-title">Technologies Used:</h4>
                            <div className="skill-tags">
                                <span className="skill-tag skill-tag-blue">React.js</span>
                                <span className="skill-tag skill-tag-sky">HTML,CSS</span>
                                <span className="skill-tag skill-tag-gray">React Router</span>
                            </div>
                        </div>
                    </div>
                    <div className="project-card">
                        <div className="project-card-content">
                            <h3 className="project-title">HRMS - Human Resource Management System</h3>
                            <p className="project-subtitle">Full-Stack Project</p>
                            <p className="project-description">
                            A comprehensive web-based HR management system designed to streamline core HR operations like employee records, leave tracking, payroll management, and user role assignments.
                            </p>
                            <div className="project-features">
                            <h4 className="project-features-title">Key Features:</h4>
                            <ul className="project-features-list">
                                <li>Admin dashboard with employee CRUD operations (Create, Read, Update, Delete).</li>
                                <li>Leave management with status tracking and role-based approvals.</li>
                                <li>Login-based user access for HR/Admin/Employee roles with session management.</li>
                                <li>Responsive UI and alert messages for actions (success/failure).</li>
                            </ul>
                            </div>
                            <div className="project-technologies">
                            <h4 className="project-technologies-title">Technologies Used:</h4>
                            <div className="skill-tags">
                                <span className="skill-tag skill-tag-blue">React.js</span>
                                <span className="skill-tag skill-tag-orange">JavaScript</span>
                                <span className="skill-tag skill-tag-purple">HTML5/CSS3</span>
                                <span className="skill-tag skill-tag-red">Spring Boot</span>
                                <span className="skill-tag skill-tag-cyan">MySQL</span>
                            </div>
                            </div>
                        </div>
                    </div>

                </div>
            </section>

            {/* Education Section */}
            <section id="education" className="section-education">
                <h2 className="section-title">Education</h2>
                <div className="education-card">
                    <h3 className="education-degree">Bachelor of Technology (B.Tech)</h3>
                    <p className="education-institution">N.B.K.R Institute of Science and Technology, Nellore</p>
                    <p className="education-details">Graduation Year: 2022 | CGPA: 7.44</p>
                </div>
            </section>

        </main>
    );
};

export default MainContent;

import React, { useEffect } from 'react';
import Navbar from './components/Navbar'; // Import Navbar component
import MainContent from './components/MainSections'; // Import MainContent component
import './App.css'; // Import global App styles

const App = () => {
    useEffect(() => {
        // Intersection Observer for active navigation links
        const sections = document.querySelectorAll('section');
        const navLinks = document.querySelectorAll('.nav-link');

        const observerOptions = {
            root: null,
            rootMargin: '0px',
            threshold: 0.4
        };

        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    navLinks.forEach(link => {
                        link.classList.remove('active');
                        if (link.getAttribute('href').substring(1) === entry.target.id) {
                            link.classList.add('active');
                        }
                    });
                }
            });
        }, observerOptions);

        sections.forEach(section => {
            observer.observe(section);
        });

        // Cleanup observer on component unmount
        return () => {
            sections.forEach(section => {
                observer.unobserve(section);
            });
        };
    }, []);

    return (
        <div className="antialiased">
            {/* Font Imports - typically in public/index.html or a global CSS file */}
            <link rel="preconnect" href="https://fonts.googleapis.com" />
            <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="true" />
            <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&display=swap" rel="stylesheet" />

            <Navbar />
            <MainContent />
            
            <footer className="footer">
                <div className="footer-content">
                    <p>&copy; 2025 Shaik Saleem. All Rights Reserved.</p>
                    <p className="footer-text">Built with React js, HTML, CSS, and JavaScript.</p>
                </div>
            </footer>
        </div>
    );
};

export default App;

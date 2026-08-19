import React from "react";
import { BrowserRouter, Routes, Route, Link } from "react-router-dom";
import "./App.css";

// Home Page
function Home() {
  return (
    <div className="page home">
      <h1>
        Hello, I'm <span>M SHARATH RAI</span>
      </h1>

      <h2>Computer Science & Engineering</h2>

      <p>
        Welcome to my portfolio website. I am interested in web development,
        programming and creating new projects.
      </p>

      <Link to="/projects" className="btn">
        View My Projects
      </Link>
    </div>
  );
}

// Skills Page
function Skills() {
  return (
    <div className="page">
      <h1>My Skills</h1>

      <div className="skills">
        <div>HTML</div>
        <div>CSS</div>
        <div>JavaScript</div>
        <div>React.js</div>
        <div>Python</div>
        <div>Java</div>
        <div>MySQL</div>
      </div>
    </div>
  );
}

// Projects Page
function Projects() {
  return (
    <div className="page">
      <h1>My Projects</h1>

      <div className="projects">
        <div className="card">
          <h2>Virtual Mouse</h2>
          <p>
            A Python project that allows users to control computer actions
            using voice commands and hand gestures.
          </p>
        </div>

        <div className="card">
          <h2>Portfolio Website</h2>
          <p>
            A responsive portfolio website created using React.js and CSS.
          </p>
        </div>

        <div className="card">
          <h2>Student Management</h2>
          <p>
            A simple project for managing student information and records.
          </p>
        </div>
      </div>
    </div>
  );
}
function Contact() {
  const myEmail = "sharathrai2008@gmail.com";
  const myPhone = "+917022924143";

  const handleSubmit = (e) => {
    e.preventDefault();

    const name = e.target.name.value;
    const email = e.target.email.value;
    const message = e.target.message.value;

    const subject = encodeURIComponent(
      `Portfolio Contact from ${name}`
    );

    const body = encodeURIComponent(
      `Name: ${name}\nEmail: ${email}\n\nMessage:\n${message}`
    );

    window.location.href =
      `mailto:${myEmail}?subject=${subject}&body=${body}`;
  };

  return (
    <div className="page">
      <h1>Contact Me</h1>

      <div className="contact-info">
        <a href={`mailto:${myEmail}`} className="contact-link">
          📧 Email Me
        </a>

        <a href={`tel:${myPhone}`} className="contact-link">
          📞 Call Me
        </a>
      </div>

      <form className="contact-form" onSubmit={handleSubmit}>
        <input
          type="text"
          name="name"
          placeholder="Your Name"
          required
        />

        <input
          type="email"
          name="email"
          placeholder="Your Email"
          required
        />

        <textarea
          name="message"
          placeholder="Your Message"
          required
        ></textarea>

        <button type="submit">
          Send Message
        </button>
      </form>
    </div>
  );
}

// Main App
function App() {
  return (
    <BrowserRouter>
      {/* Navbar */}
      <nav className="navbar">
        <h2 className="logo">MyPortfolio</h2>

        <div className="nav-links">
          <Link to="/">Home</Link>
          <Link to="/skills">Skills</Link>
          <Link to="/projects">Projects</Link>
          <Link to="/contact">Contact</Link>
        </div>
      </nav>

      {/* Routes */}
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/skills" element={<Skills />} />
        <Route path="/projects" element={<Projects />} />
        <Route path="/contact" element={<Contact />} />
      </Routes>

      {/* Footer */}
      <footer>
        <p>© 2026 My Portfolio. All Rights Reserved.</p>
      </footer>
    </BrowserRouter>
  );
}

export default App;
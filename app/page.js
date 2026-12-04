const certs = [
  ["HTB Certified Web Exploitation Expert (CWEE)", "Nov 2026"],
  ["HTB Certified Offensive AI Expert (COAE)", "Oct 2026"],
  ["TCM Security Practical AI Pentest Associate (PAPA)", "May 2026"],
  ["HTB Certified Web Exploitation Specialist (CWES)", "Mar 2026"],
  ["CompTIA Security+", "Dec 2025"],
  ["APIsec Certified API Security Analyst (CASA)", "Aug 2025"],
];

export default function Home() {
  return (
    <main>
      <h1>Robert Founds</h1>
      <p className="muted">Application Security Analyst · Oklahoma City, OK</p>

      <h2>About</h2>
      <p>
        I find, validate, and drive remediation of vulnerabilities through
        secure code review, web application penetration testing, and in-house
        security tooling. I focus on AI/LLM security, including prompt
        injection and agentic tool abuse.
      </p>

      <h2>Experience</h2>
      <div className="row">
        <span>Application Security Analyst, Paycom</span>
        <span className="muted">2025 to present</span>
      </div>
      <ul>
        <li>Security code review and web application penetration testing</li>
        <li>Building an in-house SAST engine</li>
        <li>Pentesting AI/LLM integrations</li>
      </ul>
      <div className="row">
        <span>Freelance Web Developer</span>
        <span className="muted">2020 to 2025</span>
      </div>
      <div className="row">
        <span>Teacher, AI Code Academy</span>
        <span className="muted">2022 to 2024</span>
      </div>

      <h2>Certifications</h2>
      {certs.map(([name, date]) => (
        <div className="row" key={name}>
          <span>{name}</span>
          <span className="muted">{date}</span>
        </div>
      ))}

      <h2>Education</h2>
      <p>B.S. Management Information Systems, Cybersecurity, Oklahoma State University</p>

      <h2>Contact</h2>
      <p>
        <a href="mailto:r2founds@gmail.com">Email</a> ·{" "}
        <a href="https://www.linkedin.com/in/robertfounds" rel="noopener noreferrer">LinkedIn</a> ·{" "}
        <a href="https://github.com/rfounds" rel="noopener noreferrer">GitHub</a> ·{" "}
        <a href="/RobertFounds_Resume.pdf">Resume</a>
      </p>

      <footer>© 2026 Robert Founds</footer>
    </main>
  );
}

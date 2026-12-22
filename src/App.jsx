import { useState, useEffect } from "react";
import "./App.css";

function App() {
  const [isLight, setIsLight] = useState(false);
  const [clicks, setClicks] = useState(0);

  useEffect(() => {
    document.body.classList.toggle("light", isLight);
  }, [isLight]);

  const pipelineSteps = [
    {
      step: "01",
      title: "Push Code to GitHub",
      desc: "พัฒนาโค้ด React ด้วย Vite ในเครื่อง แล้วสั่ง git push ขึ้นไปที่ Branch main ผ่าน SSH",
    },
    {
      step: "02",
      title: "GitHub Actions (CI)",
      desc: "ระบบตรวจจับการ Push อัตโนมัติ ติดตั้ง Library (npm ci) และ Build เป็นไฟล์พร้อมใช้งาน (dist/)",
    },
    {
      step: "03",
      title: "GitHub Pages (CD)",
      desc: "นำไฟล์ที่ Build เสร็จแล้วไป Deploy ขึ้นเซิร์ฟเวอร์ GitHub Pages ทำให้เว็บอัปเดตทันที",
    },
  ];

  const techStack = [
    { name: "React 18+", detail: "Library สำหรับสร้าง UI แบบ Component" },
    { name: "Vite", detail: "Build Tool ความเร็วสูงสำหรับ Front-end" },
    { name: "GitHub Actions", detail: "ระบบ Automation สำหรับทำ CI/CD" },
    { name: "GitHub Pages", detail: "พื้นที่โฮสต์เว็บไซต์ Static ฟรี" },
  ];

  return (
    <div className="page">
      {/* Navbar */}
      <header className="navbar">
        <div className="container nav-inner">
          <a href="#top" className="logo">
            <span className="logo-dot"></span>
            FrontEnd-CI-CD
          </a>
          <nav className="nav-links">
            <a href="#workflow">Workflow</a>
            <a href="#stack">Tech Stack</a>
            <button
              className="theme-toggle"
              onClick={() => setIsLight((prev) => !prev)}
              aria-label="สลับธีม"
            >
              {isLight ? "🌙 Dark" : "☀️ Light"}
            </button>
          </nav>
        </div>
      </header>

      {/* Hero Section */}
      <main id="top">
        <section className="hero container">
          <div className="status-badge">
            <span className="pulse-dot"></span>
            Automated Deployment Active • v1.0.0
          </div>
          <h1>
            Modern Front-end with <br />
            <span className="gradient-text">Automated CI/CD Pipeline</span>
          </h1>
          <p className="hero-desc">
            เว็บไซต์ตัวอย่างที่สร้างด้วย React และ Vite เชื่อมต่อกับ GitHub
            Actions เพื่อทดสอบกระบวนการ Continuous Integration และ Continuous
            Deployment ขึ้นสู่ GitHub Pages
            แบบอัตโนมัติทุกครั้งที่มีการอัปเดตโค้ด
          </p>
          <div className="hero-actions">
            <a
              href="https://github.com/AthipMix/FrontEnd-CI-CD"
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-primary"
            >
              ดูซอร์สโค้ดบน GitHub
            </a>
            <button
              className="btn btn-secondary"
              onClick={() => setClicks((c) => c + 1)}
            >
              ทดสอบ State ({clicks})
            </button>
          </div>
        </section>

        {/* Workflow Section */}
        <section id="workflow" className="section container">
          <div className="section-header">
            <h2>ขั้นตอนการทำงานของระบบ (CI/CD)</h2>
            <p>เบื้องหลังการทำงานอัตโนมัติตั้งแต่การแก้โค้ดจนเว็บไซต์ออนไลน์</p>
          </div>
          <div className="grid-3">
            {pipelineSteps.map((item) => (
              <div className="card" key={item.step}>
                <span className="step-num">{item.step}</span>
                <h3>{item.title}</h3>
                <p>{item.desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Tech Stack Section */}
        <section id="stack" className="section container">
          <div className="section-header">
            <h2>เครื่องมือที่ใช้ในโปรเจกต์</h2>
            <p>เทคโนโลยีหลักที่ขับเคลื่อนหน้าเว็บไซต์และระบบ Deployment นี้</p>
          </div>
          <div className="grid-4">
            {techStack.map((tech) => (
              <div className="card tech-card" key={tech.name}>
                <h3>{tech.name}</h3>
                <p>{tech.detail}</p>
              </div>
            ))}
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="footer">
        <div className="container footer-inner">
          <p>© {new Date().getFullYear()} AthipMix • FrontEnd-CI-CD Project</p>
          <a
            href="https://github.com/AthipMix/FrontEnd-CI-CD/actions"
            target="_blank"
            rel="noopener noreferrer"
          >
            ดูสถานะ GitHub Actions →
          </a>
        </div>
      </footer>
    </div>
  );
}

export default App;

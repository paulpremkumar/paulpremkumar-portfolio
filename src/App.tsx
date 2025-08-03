import React from "react";

const App: React.FC = () => {
  return (
    <div className="bg-gray-50 text-gray-900 min-h-screen">
      <header className="bg-white shadow-md p-6">
        <h1 className="text-2xl font-bold text-blue-600">Paul Prem Kumar</h1>
        <p className="text-gray-600">Full-Stack Web Developer & Technical Lead</p>
      </header>

      <main className="p-6">
        <section id="about" className="mb-10">
          <h2 className="text-xl font-semibold mb-2">About Me</h2>
          <p>
            10+ years building SaaS platforms with Angular, React, Spring Boot,
            and Node.js. Experienced in mentoring teams and architecting
            enterprise apps.
          </p>
        </section>

        <section id="skills" className="mb-10">
          <h2 className="text-xl font-semibold mb-2">Skills</h2>
          <ul className="list-disc ml-6">
            <li>Frontend: React, Angular, Tailwind CSS</li>
            <li>Backend: Java Spring Boot, Node.js, PHP</li>
            <li>Databases: MySQL, PostgreSQL, Redis</li>
            <li>DevOps: Docker, GitHub Actions, AWS</li>
          </ul>
        </section>

        <section id="projects">
          <h2 className="text-xl font-semibold mb-2">Projects</h2>
          <div className="space-y-4">
            <div className="p-4 border rounded-md shadow">
              <h3 className="font-bold">Learner App</h3>
              <p>
                Onboarding & e‑learning platform for UK clients. 300+ employees
                onboarded in 3 months, reduced grading effort by 50%.
              </p>
              <p className="text-sm text-gray-600">
                Tech: Angular 15, Spring Boot, MySQL
              </p>
            </div>

            <div className="p-4 border rounded-md shadow">
              <h3 className="font-bold">Incident Tracker</h3>
              <p>
                Incident logging system for insurance claims. Reduced SLA from 6h → 3h.
              </p>
              <p className="text-sm text-gray-600">Tech: Angular, Spring Boot</p>
            </div>
          </div>
        </section>
      </main>

      <footer className="bg-gray-900 text-white text-center py-4">
        © {new Date().getFullYear()} Paul Prem Kumar
      </footer>
    </div>
  );
};

export default App;

import ProjectCard from "./components/ProjectCard";
import CertificateCard from "./components/CerificateCard";

import "./App.css";

function App() {
  return (
    <div className="container">

      <h1>Projects</h1>

      <div className="cards">

        <ProjectCard
          title="TransitOps"
          description="Smart fleet dispatch platform optimized for high-concurrency tracking and route orchestration."
          technologies={[
            "SPRING BOOT",
            "JAVA",
            "WEBSOCKETS",
            "PROJECT REACTOR",
          ]}
        />

      </div>

      <h1>Certificates</h1>

      <div className="cards">

        <CertificateCard
          title="Machine Learning Specialization"
          company="Coursera"
          date="January 2026"
          link="https://example.com"
        />

        <CertificateCard
          title="AWS Cloud Practitioner"
          company="Amazon Web Services"
          date="March 2026"
          link="https://example.com"
        />

      </div>

    </div>
  );
}

export default App;
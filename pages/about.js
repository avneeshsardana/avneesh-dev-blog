import Navbar from "../components/Navbar";

export default function About() {
  return (
    <div>
      <Navbar />

      <div className="max-w-3xl mx-auto py-12">

        <h1 className="text-4xl font-bold mb-6">
          About Avneesh
        </h1>

        <p>
          DevOps Engineer with 14+ years of experience
          in cloud architecture, Kubernetes, CI/CD and
          automation.
        </p>

      </div>
    </div>
  );
}

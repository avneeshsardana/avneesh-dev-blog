import Navbar from "../components/Navbar";

export default function Home() {
  return (
    <div>
      <Navbar />

      <section className="text-center py-20 bg-gray-100">
        <h1 className="text-5xl font-bold mb-6">
          AI & DevOps with Avneesh
        </h1>

        <p className="text-lg">
          Practical DevOps, Cloud Architecture and AI insights
        </p>

        <a
          href="/blog"
          className="mt-6 inline-block bg-blue-600 text-white px-6 py-3 rounded"
        >
          Read the Blog
        </a>
      </section>
    </div>
  );
}

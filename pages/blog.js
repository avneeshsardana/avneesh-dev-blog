import Navbar from "../components/Navbar";

export default function Blog() {

  const posts = [
    {
      title: "How AI Will Change DevOps in 2026",
      desc: "AI will transform incident detection and automation."
    },
    {
      title: "Building Kubernetes Pipelines with Jenkins",
      desc: "Step by step CI/CD pipelines using Jenkins and Helm."
    },
    {
      title: "Terraform Best Practices",
      desc: "Production ready infrastructure as code strategies."
    }
  ];

  return (
    <div>
      <Navbar />

      <div className="max-w-4xl mx-auto py-12">

        <h1 className="text-4xl font-bold mb-8">
          DevOps & AI Articles
        </h1>

        {posts.map((post,i) => (
          <div key={i} className="border p-6 mb-6 rounded">

            <h2 className="text-2xl font-semibold">
              {post.title}
            </h2>

            <p className="text-gray-600 mt-2">
              {post.desc}
            </p>

          </div>
        ))}

      </div>
    </div>
  );
}

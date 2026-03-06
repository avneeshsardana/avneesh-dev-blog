export default function Navbar() {
  return (
    <nav className="flex justify-between items-center p-6 bg-gray-900 text-white">
      <h1 className="text-xl font-bold">avneesh.dev</h1>

      <div className="space-x-6">
        <a href="/">Home</a>
        <a href="/blog">Blog</a>
        <a href="/about">About</a>
      </div>
    </nav>
  );
}

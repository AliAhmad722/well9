export default function Page() {
  return (
    <main className="min-h-screen bg-gray-100 flex flex-col">
      {/* Navbar */}
      <header className="bg-black text-white p-4 flex items-center justify-between">
        <h1 className="text-2xl font-bold">CarZone</h1>
        <nav className="space-x-6">
          <a href="#" className="hover:text-yellow-400">Home</a>
          <a href="#" className="hover:text-yellow-400">Cars</a>
          <a href="#" className="hover:text-yellow-400">About</a>
          <a href="#" className="hover:text-yellow-400">Contact</a>
        </nav>
      </header>

      {/* Hero Section */}
      <section className="bg-gradient-to-r from-gray-900 to-gray-700 text-white text-center py-20 px-6">
        <h2 className="text-5xl font-extrabold mb-4">Find Your Dream Car</h2>
        <p className="text-lg mb-6">
          Explore the best collection of luxury and sports cars.
        </p>
        <button className="bg-yellow-400 hover:bg-yellow-500 text-black font-semibold py-3 px-6 rounded">
          Browse Cars
        </button>
      </section>

      {/* Featured Cars */}
      <section className="p-10 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8 flex-1">
        <div className="bg-white shadow rounded p-4">
          <img
            src="https://via.placeholder.com/300x200.png?text=Car+1"
            alt="Car 1"
            className="rounded mb-4"
          />
          <h3 className="text-xl font-bold">Lamborghini Aventador</h3>
          <p className="text-gray-600">$393,695</p>
        </div>

        <div className="bg-white shadow rounded p-4">
          <img
            src="https://via.placeholder.com/300x200.png?text=Car+2"
            alt="Car 2"
            className="rounded mb-4"
          />
          <h3 className="text-xl font-bold">Ferrari F8</h3>
          <p className="text-gray-600">$276,550</p>
        </div>

        <div className="bg-white shadow rounded p-4">
          <img
            src="https://via.placeholder.com/300x200.png?text=Car+3"
            alt="Car 3"
            className="rounded mb-4"
          />
          <h3 className="text-xl font-bold">Porsche 911 Turbo</h3>
          <p className="text-gray-600">$182,900</p>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-black text-white text-center py-6">
        <p>© 2025 CarZone. All rights reserved.</p>
      </footer>
    </main>
  )
}

import Image from "next/image";
import {
  FaSearch,
  FaShoppingBag,
  FaBars,
  FaPlay,
} from "react-icons/fa";

export default function Home() {
  return (
    <main className="min-h-screen bg-[#071a0f] text-white">
      {/* Navbar */}
      <nav className="flex items-center justify-between px-8 py-6">
        <h1 className="text-2xl font-bold text-green-300">
          FloraVision.
        </h1>

        <ul className="hidden md:flex gap-8 text-sm">
          <li>Home</li>
          <li>Plants Type</li>
          <li>More</li>
          <li>Contact</li>
        </ul>

        <div className="flex gap-5 text-lg">
          <FaSearch />
          <FaShoppingBag />
          <FaBars />
        </div>
      </nav>

      {/* Hero Section */}
      <section className="max-w-7xl mx-auto px-8 py-10">
        <div className="grid md:grid-cols-2 gap-10 items-center">
          
          {/* Left Content */}
          <div>
            <h1 className="text-6xl font-bold mb-4">
              Earth's Exhale
            </h1>

            <p className="text-gray-300 mb-8 max-w-xl">
              "Earth Exhale" symbolizes the purity and vitality of the
              Earth's natural environment and its essential role in
              sustaining life.
            </p>

            <div className="flex items-center gap-4">
              <button className="border px-6 py-3 rounded-lg hover:bg-white hover:text-black transition">
                Buy Now
              </button>

              <button className="flex items-center gap-2">
                <FaPlay />
                Live Demo
              </button>
            </div>
          </div>

          {/* Right Content */}
          <div className="relative flex justify-center">
            <Image
              src="/images/hero-plant.png"
              alt="Hero Plant"
              width={350}
              height={350}
              className="object-contain"
            />

            <div className="absolute top-5 right-0 bg-white/10 backdrop-blur-lg p-5 rounded-3xl border border-white/20">
              <p className="text-sm text-gray-300">
                Indoor Plant
              </p>

              <h3 className="text-2xl font-semibold mt-2">
                Aglaonema Plant
              </h3>

              <button className="mt-4 border px-4 py-2 rounded-lg hover:bg-white hover:text-black transition">
                Buy Now
              </button>
            </div>
          </div>

        </div>
      </section>
    </main>
  );
}
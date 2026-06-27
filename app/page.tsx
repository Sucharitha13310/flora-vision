import Image from "next/image";

const products = [
  {
    name: "Aglaonema Plant",
    price: "Rs. 300/-",
    image: "/images/aglaonema-plant.png",
    description:
      "The Aglaonema plant, commonly known as Chinese Evergreen known for its attractive foliage and ease of care.",
  },
  {
    name: "Plantain Lilies",
    price: "Rs. 380/-",
    image: "/images/dieffenbachia-plant.png",
    description:
      "Hostas are primarily grown for their lush decorative leaves.",
  },
  {
    name: "Cactus",
    price: "Rs. 259/-",
    image: "/images/cactus.png",
    description:
      "Known for thriving in arid environments and low maintenance.",
  },
  {
    name: "Swiss Cheese Plant",
    price: "Rs. 400/-",
    image: "/images/monstera-plant.png",
    description:
      "Popular tropical houseplant known for perforated leaves.",
  },
  {
    name: "Sansevieria Plant",
    price: "Rs. 450/-",
    image: "/images/bird-of-paradise.png",
    description:
      "A stunning indoor plant admired for striking appearance.",
  },
  {
    name: "Agave Plant",
    price: "Rs. 359/-",
    image: "/images/aloe-vera.png",
    description:
      "A succulent plant known for thick fleshy leaves.",
  },
];

const reviews = [
  {
    name: "Shelly Russel",
    image: "/images/review1.png",
    text: "Just got my hands on some absolutely awesome plants, and I couldn't be happier!",
  },
  {
    name: "Lula Rolfson",
    image: "/images/review2.png",
    text: "Each one has its own unique charm and personality, and they've already started brightening up my space.",
  },
  {
    name: "Carol Huels",
    image: "/images/review3.png",
    text: "It's like bringing a little piece of nature indoors. Definitely worth the investment.",
  },
];

export default function Home() {
  return (
    <main className="flora-page">
      <nav className="navbar">
        <div className="logo">
          <Image
            src="/images/logo.png"
            alt="FloraVision"
            width={40}
            height={40}
          />
          <span>FloraVision.</span>
        </div>

        <ul className="nav-links">
          <li>Home</li>
          <li>Plants Type</li>
          <li>More</li>
          <li>Contact</li>
        </ul>

        <div className="nav-icons">
          <span>🔍</span>
          <span>🛒</span>
          <span>☰</span>
        </div>
      </nav>

      <section className="hero">
        <Image
          src="/images/hero-plant.jpg"
          alt="Hero"
          fill
          priority
          className="hero-bg"
        />

        <div className="overlay" />

        <div className="hero-content">
          <div className="hero-left">
            <h1>Earth&apos;s Exhale</h1>

            <p>
              Earth Exhale symbolizes the purity and vitality of the Earth&apos;s
              natural environment and its essential role in sustaining life.
            </p>

            <div className="hero-buttons">
              <button className="btn-primary">Buy Now</button>
              <button className="btn-secondary">Live Demo</button>
            </div>

            <div className="review-float glass">
              <h4>Ronnie Hamill</h4>
              <p>
                I can&apos;t express how thrilled I am with my new natural plants.
              </p>
            </div>
          </div>

          <div className="hero-card glass">
            <Image
              src="/images/aglaonema-plant.png"
              alt="Aglaonema"
              width={220}
              height={220}
            />

            <p>Indoor Plant</p>
            <h3>Aglaonema Plant</h3>

            <button>Buy Now</button>
          </div>
        </div>

        <div className="trendy-wrapper">
          <h2 className="section-title">Our Trendy Plants</h2>

          <div className="feature-card glass">
            <Image
              src="/images/dieffenbachia-plant.png"
              alt="Plant"
              width={280}
              height={280}
            />

            <div>
              <h3>For Your Desks Decorations</h3>

              <p>
                Beautiful desk decoration plant that adds freshness and style.
              </p>

              <h4>Rs. 599/-</h4>

              <button className="btn-primary">Explore</button>
            </div>
          </div>

          <div className="feature-card glass reverse">
            <div>
              <h3>For Your Desks Decorations</h3>

              <p>
                The greenery adds a touch of nature and serenity to your desk.
              </p>

              <h4>Rs. 399/-</h4>

              <button className="btn-primary">Explore</button>
            </div>

            <Image
              src="/images/haworthia.png"
              alt="Plant"
              width={260}
              height={260}
            />
          </div>
        </div>
      </section>

      <section className="section">
        <h2 className="section-title">Our Top Selling Plants</h2>

        <div className="product-grid">
          {products.map((plant, index) => (
            <div className="product-card glass" key={index}>
              <Image
                src={plant.image}
                alt={plant.name}
                width={220}
                height={220}
              />

              <h3>{plant.name}</h3>
              <p>{plant.description}</p>
              <h4>{plant.price}</h4>
            </div>
          ))}
        </div>
      </section>
       id="mwdg0z"
      {/* Customer Reviews */}
      <section className="section">
        <h2 className="section-title">Customer Review</h2>

        <div className="review-grid">
          {reviews.map((review, index) => (
            <div className="review-card glass" key={index}>
              <div className="review-header">
                <Image
                  src={review.image}
                  alt={review.name}
                  width={60}
                  height={60}
                  className="review-avatar"
                />

                <div>
                  <h3>{review.name}</h3>
                  <p className="stars">★★★★★</p>
                </div>
              </div>

              <p className="review-text">{review.text}</p>
            </div>
          ))}
        </div>
      </section>

      {/* O2 Section */}
      <section className="section">
        <h2 className="section-title">Our Best O2</h2>

        <div className="oxygen-card glass">
          <Image
            src="/images/aglaonema-plant.png"
            alt="Oxygen Plant"
            width={420}
            height={420}
          />

          <div className="oxygen-content">
            <h2>
              We Have Small And Best O2 Plants Collection&apos;s
            </h2>

            <p>
              Oxygen-producing plants, often referred to as O2 plants,
              are those that release oxygen into the atmosphere through
              the process of photosynthesis.
            </p>

            <p>
              Many plants can help filter out pollutants and toxins
              from the air, such as formaldehyde, benzene and
              trichloroethylene. This makes indoor environments
              healthier and more refreshing.
            </p>

            <button className="btn-primary">
              Explore
            </button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="footer">
        <div className="footer-about">
          <div className="logo">
            <Image
              src="/images/logo.png"
              alt="Logo"
              width={40}
              height={40}
            />

            <span>FloraVision.</span>
          </div>

          <p>
            From lush indoor greens to vibrant outdoor blooms,
            our plants are crafted to thrive and elevate your
            living environment.
          </p>

          <div className="social-links">
            <span>Facebook</span>
            <span>Twitter</span>
            <span>LinkedIn</span>
          </div>
        </div>

        <div className="footer-links">
          <h4>Quick Links</h4>

          <ul>
            <li>Home</li>
            <li>Types Of Plants</li>
            <li>Contact</li>
            <li>Privacy</li>
          </ul>
        </div>

        <div className="footer-subscribe">
          <h4>For Every Update</h4>

          <div className="subscribe">
            <input
              type="email"
              placeholder="Enter Email"
            />

            <button>
              Subscribe
            </button>
          </div>
        </div>
      </footer>

      <div className="copyright">
        © 2025 FloraVision. All Rights Reserved.
      </div>
    </main>
  );
}


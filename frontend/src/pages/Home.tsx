import { useNavigate } from "react-router-dom";

const Home = () => {
  const navigate = useNavigate();

  return (
    <div className="home">
      <section className="hero">
        <div className="hero-copy">
          <p className="eyebrow">A BETTER WAY TO SHOP</p>
          <h1>Good things.<br /><span>Good prices.</span></h1>
          <p>Discover everyday essentials and little luxuries selected to make life feel that bit better.</p>
          <button className="hero-btn" onClick={() => navigate("/products")}>
            Explore the collection <span aria-hidden="true">→</span>
          </button>
          <div className="hero-trust"><span>✦</span> Carefully picked. Happily priced.</div>
        </div>
        <div className="hero-art" aria-label="Featured collection">
          <div className="hero-art-orbit" />
          <div className="hero-art-copy"><span>THE EVERYDAY EDIT</span><strong>Find your<br />kind of good.</strong></div>
          <span className="hero-art-sparkle sparkle-one">✳</span>
          <span className="hero-art-sparkle sparkle-two">✦</span>
        </div>
      </section>

      <section className="home-benefits" aria-label="Shopping benefits">
        <div><span>✦</span><p><strong>Curated finds</strong><small>Picked with care</small></p></div>
        <div><span>↗</span><p><strong>Easy browsing</strong><small>Find it in a few clicks</small></p></div>
        <div><span>♡</span><p><strong>Save what you love</strong><small>Your wishlist, your way</small></p></div>
      </section>

      <section className="home-featured">
        <div className="section-heading">
          <div><p className="eyebrow">A LITTLE INSPIRATION</p><h2>Shop the way you like</h2></div>
          <button className="text-link" onClick={() => navigate("/products")}>Browse everything →</button>
        </div>
        <div className="features">
          <button className="feature-card" onClick={() => navigate("/products")}>
            <span className="feature-icon">⌕</span>
            <span><strong>Browse the edit</strong><small>Explore thoughtful finds for everyday life.</small></span>
            <span className="feature-arrow">↗</span>
          </button>
          <button className="feature-card" onClick={() => navigate("/products")}>
            <span className="feature-icon">♡</span>
            <span><strong>Save your favorites</strong><small>Keep the things you love close by.</small></span>
            <span className="feature-arrow">↗</span>
          </button>
          <button className="feature-card" onClick={() => navigate("/products")}>
            <span className="feature-icon">✳</span>
            <span><strong>Shop with ease</strong><small>A simple, smooth way to find your next favorite.</small></span>
            <span className="feature-arrow">↗</span>
          </button>
        </div>
      </section>
    </div>
  );
};

export default Home;

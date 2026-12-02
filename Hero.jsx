import { Link } from 'react-router-dom';
import './Hero.css';

// The big banner at the top of the home page.
// It shows the first few products so the page feels alive.
function Hero({ products }) {
  const featured = products.slice(0, 4);

  return (
    <section className="hero">
      <div className="container hero-inner">
        <div className="hero-text">
          <h1>Good things for everyday life</h1>
          <p>
            Electronics, jewelry and clothing for men and women, all in one place. Add what you
            like and your cart will still be here when you come back.
          </p>
          <div className="hero-actions">
            <a href="#products" className="btn btn-light">
              Shop all products
            </a>
            <Link to="/cart" className="btn btn-outline-light">
              View cart
            </Link>
          </div>
        </div>

        {featured.length > 0 && (
          <div className="hero-gallery">
            {featured.map((product) => (
              <Link
                key={product.id}
                to={`/product/${product.id}`}
                className="hero-tile"
                aria-label={product.title}
              >
                <img src={product.image} alt="" />
              </Link>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}

export default Hero;

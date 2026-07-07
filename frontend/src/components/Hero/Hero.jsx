import "./Hero.css";
import SearchBar from "../SearchBar/SearchBar";

function Hero({ search, setSearch }) {
  return (
    <section className="hero">
      <div className="hero-content">
        <h1>
          Discover Delicious Food Near You 🍕
        </h1>

        <p>
          Order from your favourite restaurants and enjoy delicious meals
          delivered to your doorstep in minutes.
        </p>

        <SearchBar
          search={search}
          setSearch={setSearch}
        />

        <button
          className="hero-btn"
          onClick={() =>
            window.scrollTo({
              top: 850,
              behavior: "smooth",
            })
          }
        >
          Explore Menu
        </button>
      </div>
    </section>
  );
}

export default Hero;
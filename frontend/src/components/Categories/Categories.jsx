import "./Categories.css";

function Categories({ selectedCategory, setSelectedCategory }) {
  const categories = [
    "All",
    "Pizza",
    "Burger",
    "Fries",
    "Sushi",
    "Noodles",
    "Salads",
    "Biryani",
    "Chicken",
    "Pasta",
    "Dessert",
    "Taco",
    "Sandwiches",
  ];

  const getEmoji = (category) => {
    switch (category) {
      case "All":
        return "🍽️";
      case "Pizza":
        return "🍕";
      case "Burger":
        return "🍔";
      case "Fries":
        return "🍟";
      case "Sushi":
        return "🍣";
      case "Noodles":
        return "🍜";
      case "Salads":
        return "🥗";
      case "Biryani":
        return "🍛";
      case "Chicken":
        return "🍗";
      case "Pasta":
        return "🍝";
      case "Dessert":
        return "🍰";
      case "Taco":
        return "🌮";
      case "Sandwiches":
        return "🥪";
      default:
        return "🍽️";
    }
  };

  return (
    <section className="categories">
      <h2 className="categories-title">
        Browse Categories
      </h2>

      <div className="categories-container">
        {categories.map((category) => (
          <div
            key={category}
            className={`category-card ${
              selectedCategory === category ? "active" : ""
            }`}
            onClick={() => setSelectedCategory(category)}
            style={{ cursor: "pointer" }}
          >
            {getEmoji(category)} {category}
          </div>
        ))}
      </div>
    </section>
  );
}

export default Categories;
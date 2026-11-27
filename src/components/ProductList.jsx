import ProductCard from "./ProductCard";
export const sampleProducts = [
  {
    id: 1,
    name: "Apple",
    price: 1.0,
    category: "Fruits",
    inStock: true,
  },
  {
    id: 2,
    name: "Milk",
    price: 2.5,
    category: "Dairy",
    inStock: false,
  },
];

function ProductList({ category, setCategory, addToCart }) {
  const filteredProducts =
    category === "All"
      ? sampleProducts
      : sampleProducts.filter(
          (product) => product.category === category
        );

  return (
    <div>
      <h2>Available Products</h2>

      <label htmlFor="category-filter">
        Filter by category:
      </label>

      <select
        id="category-filter"
        value={category}
        onChange={(event) => setCategory(event.target.value)}
      >
        <option value="All">All Categories</option>
        <option value="Fruits">Fruits</option>
        <option value="Dairy">Dairy</option>
        <option value="NonExistent">NonExistent</option>
      </select>

      {filteredProducts.length > 0 ? (
        filteredProducts.map((product) => (
          <ProductCard
            key={product.id}
            product={product}
            addToCart={addToCart}
          />
        ))
      ) : (
        <p>No products available</p>
      )}
    </div>
  );
}

export default ProductList;

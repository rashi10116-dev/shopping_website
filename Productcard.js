function Card({ product }) {
  return (
    <div className="product-card">
       <img
        src={product.image}
        alt={product.name}
        className="product-image"
      />

      <h3 className="product-title">{product.name}</h3>

      <p className="product-price">₹{product.price}</p>

      <p className="product-rating">⭐ {product.rating}</p>

      {product.inStock ? (
        <button className="add-to-cart">Add to Cart</button>
      ) : (
        <span className="out-of-stock">Out of Stock</span>
      )} 
    </div>
  );
}

export default Card;

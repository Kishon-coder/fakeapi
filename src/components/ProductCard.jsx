function ProductCard({ product, onAdd }) {
  return (
    <div className="border p-4 rounded shadow hover:shadow-lg">
      <img src={product.image} alt={product.title} className="h-40 mx-auto object-contain" />
      <h3 className="font-bold text-lg">{product.title}</h3>
      <p>${product.price}</p>
      <button
        className="mt-6 px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600"
        onClick={() => onAdd(product)}
      >
        Add to Cart
      </button>
    </div>
  );
}
export default ProductCard;
function Navbar({ cartCount, onCartClick }) {
  return (
    <div className="flex justify-between items-center bg-gray-800 text-white p-4">
      <h1 className="text-xl font-bold">Fake Store</h1>
      <button onClick={onCartClick} className="relative">
        🛒
        <span className="absolute -top-2 -right-2 bg-red-500 text-xs px-2 py-1 rounded-full">{cartCount}</span>
      </button>
    </div>
  );
}
export default Navbar;
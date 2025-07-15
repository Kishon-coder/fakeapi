function CartModal({ cartItems, onClose, onRemove }) {
  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center z-50">
      <div className="bg-white p-6 w-11/12 md:w-2/3 lg:w-1/2 rounded shadow-lg">
        <h2 className="text-2xl mb-4">Your Cart</h2>
        {cartItems.length === 0 ? (
          <p>No items in the cart.</p>
        ) : (
          <ul>
            {cartItems.map(item => (
              <li key={item.id} className="flex justify-between items-center mb-3">
                <span>{item.title}</span>
                <button onClick={() => onRemove(item.id)} className="bg-red-500 text-white px-3 py-1 rounded">Remove</button>
              </li>
            ))}
          </ul>
        )}
        <button onClick={onClose} className="mt-4 bg-gray-800 text-white px-4 py-2 rounded">Close</button>
      </div>
    </div>
  );
}
export default CartModal;
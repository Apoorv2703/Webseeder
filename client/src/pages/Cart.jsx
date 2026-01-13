import { useDispatch, useSelector } from "react-redux";
import {
  removeFromCart,
  clearCart,
  incrementQuantity,
  decrementQuantity,
} from "../features/cart/cartSlice";

const Cart = () => {
  const { items = [] } = useSelector((state) => state.cart || {});
  const dispatch = useDispatch();

  const totalPrice = items.reduce(
    (acc, item) => acc + item.price * item.quantity,
    0
  );

  if (items.length === 0) {
    return (
      <h1 className="text-center text-2xl font-bold mt-20">
        Your Cart is Empty
      </h1>
    );
  }

  return (
    <div className="mt-20 px-4">
      <h1 className="text-2xl font-bold mb-6">Shopping Cart</h1>
      <div className="space-y-4">
        {items.map((item, index) => (
          <div
            key={index}
            className="flex items-center border p-4 rounded-lg shadow-md"
          >
            <img
              src={item.image}
              alt={item.name}
              className="w-48 h-48 object-cover rounded-md"
            />
            <div className="ml-4 flex-1">
              <h2 className="font-semibold text-lg">{item.name}</h2>
              <p className="text-gray-600">{item.description}</p>
              <p className="font-bold text-yellow-500">₹{item.price}</p>
              <div className="flex items-center gap-2 mt-1">
                <button
                  onClick={() => dispatch(decrementQuantity(item.name))}
                  className="bg-gray-300 text-black px-2 py-1 rounded hover:bg-gray-400"
                >
                  -
                </button>
                <span>{item.quantity}</span>
                <button
                  onClick={() => dispatch(incrementQuantity(item.name))}
                  className="bg-gray-300 text-black px-2 py-1 rounded hover:bg-gray-400"
                >
                  +
                </button>
              </div>
            </div>
            <button
              onClick={() => dispatch(removeFromCart(item.name))}
              className="bg-red-500 text-white px-3 py-1 rounded hover:bg-red-400"
            >
              Remove
            </button>
          </div>
        ))}
      </div>

      <div className="mt-6 flex justify-between items-center border-t pt-4">
        <h2 className="text-xl font-bold">Total: ₹{totalPrice}</h2>
        <button
          onClick={() => dispatch(clearCart())}
          className="bg-black text-white px-4 py-2 rounded hover:bg-gray-800"
        >
          Clear Cart
        </button>
      </div>
    </div>
  );
};

export default Cart;
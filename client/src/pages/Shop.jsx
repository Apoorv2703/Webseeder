import { useState } from "react";
import { useDispatch } from "react-redux";
import { addToCart } from "../features/cart/cartSlice";

const Shop = () => {
  const dispatch = useDispatch();
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const products = [
    {
      name: "Wireless Headphones",
      description: "Noise cancelling",
      price: 2999,
      image:
        "https://plus.unsplash.com/premium_photo-1679513691474-73102089c117?q=80&w=1626&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    },
    {
      name: "Smartwatch",
      description: "Fitness tracker",
      price: 4999,
      image:
        "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=600",
    },
    {
      name: "Bluetooth Speaker",
      description: "Portable & Waterproof",
      price: 1999,
      image:
        "https://images.unsplash.com/photo-1519677100203-a0e668c92439?w=600",
    },
    {
      name: "Laptop",
      description: "16GB RAM, 512GB SSD",
      price: 59999,
      image:
        "https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=600",
    },
    {
      name: "Gaming Mouse",
      description: "RGB, 16000 DPI",
      price: 2999,
      image:
        "https://images.unsplash.com/photo-1725440158555-30f0a4e38f76?q=80&w=1740&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    },
  ];

  const handleAddToCart = (product) => {
    dispatch(addToCart(product));
    setSelectedProduct(product);
    setIsModalOpen(true);
  };

  return (
    <div className="container mx-auto my-20 px-4">
      <h1 className="text-3xl font-bold mb-8 text-center">Shop Our Products</h1>

      <div className="grid sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
        {products.map((product, index) => (
          <div
            key={index}
            className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-2xl transition-shadow duration-300 group"
          >
            <div className="relative">
              <img
                src={product.image}
                alt={product.name}
                className="w-full h-56 object-cover group-hover:scale-105 transition-transform duration-300"
              />
            </div>
            <div className="p-5">
              <h2 className="text-xl font-semibold mb-2">{product.name}</h2>
              <p className="text-gray-500 mb-3">{product.description}</p>
              <p className="text-yellow-500 font-bold text-lg mb-4">
                ₹{product.price}
              </p>
              <button
                onClick={() => handleAddToCart(product)}
                className="w-full py-2 bg-yellow-500 text-black rounded-lg font-semibold hover:bg-yellow-400 transition-colors"
              >
                Add to Cart
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Modal */}
      {isModalOpen && selectedProduct && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-xl w-96 p-6 relative">
            <button
              onClick={() => setIsModalOpen(false)}
              className="absolute top-3 right-3 text-gray-500 hover:text-gray-800 font-bold text-xl"
            >
              &times;
            </button>
            <h2 className="text-2xl font-bold mb-4">{selectedProduct.name}</h2>
            <img
              src={selectedProduct.image}
              alt={selectedProduct.name}
              className="w-full h-48 object-cover mb-4 rounded-lg"
            />
            <p className="text-gray-600 mb-4">{selectedProduct.description}</p>
            <p className="text-yellow-500 font-bold text-xl mb-4">
              ₹{selectedProduct.price}
            </p>
            <button
              onClick={() => setIsModalOpen(false)}
              className="w-full py-2 bg-green-500 text-white rounded-lg hover:bg-green-600 transition-colors"
            >
              Continue Shopping
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default Shop;
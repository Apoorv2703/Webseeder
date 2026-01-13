import React, { useEffect, useState } from "react";
import { useSelector } from "react-redux";
import { Link, useNavigate } from "react-router-dom";

// Mock icons as React components
const FaStar = () => <span>⭐</span>;
const FaShoppingCart = () => <span>🛒</span>;
const FaStore = () => <span>🏪</span>;
const FaShieldAlt = () => <span>🛡️</span>;
const FaTruck = () => <span>🚚</span>;
const FaHeadset = () => <span>🎧</span>;
const FaArrowRight = () => <span>→</span>;
const FaLightbulb = () => <span>💡</span>;
const FaMobile = () => <span>📱</span>;
const FaLaptop = () => <span>💻</span>;

const Home = () => {
  const { user } = useSelector((state) => state.auth);
  const [isVisible, setIsVisible] = useState(false);
  const navigation = useNavigate();

  useEffect(() => {
    setIsVisible(true);
  }, []);

  if (!user) {
    navigation("./login");
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900">
      {/* Hero Section */}
      <div className="relative overflow-hidden">
        {/* Animated Background Elements */}
        <div className="absolute inset-0">
          <div className="absolute top-20 left-10 w-72 h-72 bg-purple-500 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-pulse"></div>
          <div
            className="absolute top-40 right-10 w-72 h-72 bg-yellow-500 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-pulse"
            style={{ animationDelay: "1s" }}
          ></div>
          <div
            className="absolute -bottom-8 left-20 w-72 h-72 bg-blue-500 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-pulse"
            style={{ animationDelay: "2s" }}
          ></div>
        </div>

        <div className="relative max-w-7xl mx-auto px-4 py-24 sm:px-6 lg:px-8 pt-32">
          <div
            className={`text-center transition-all duration-1000 ${
              isVisible
                ? "translate-y-0 opacity-100"
                : "translate-y-10 opacity-0"
            }`}
          >
            <div className="inline-flex items-center px-4 py-2 bg-white/10 backdrop-blur-sm rounded-full text-white mb-6 border border-white/20">
              <FaLightbulb />
              <span className="ml-2 text-sm font-medium">
                New Electronics Collection
              </span>
            </div>

            <h1 className="text-5xl md:text-7xl font-black mb-6 bg-gradient-to-r from-white via-purple-200 to-yellow-200 bg-clip-text text-transparent leading-tight">
              Latest Electronics
              <span className="block bg-gradient-to-r from-yellow-400 via-purple-400 to-blue-400 bg-clip-text text-transparent">
                At Best Prices
              </span>
            </h1>

            <p className="text-xl md:text-2xl mb-12 text-gray-300 max-w-3xl mx-auto leading-relaxed">
              Discover cutting-edge technology and premium electronics with
              <span className="text-yellow-400 font-semibold">
                {" "}
                unbeatable prices
              </span>{" "}
              and
              <span className="text-purple-400 font-semibold">
                {" "}
                lightning-fast delivery
              </span>
            </p>

            <div className="flex flex-col sm:flex-row justify-center gap-6 mb-16">
              <Link
                to="/shop"
                className="group relative w-full sm:w-auto bg-gradient-to-r from-yellow-500 to-yellow-400 text-black px-10 py-4 rounded-full text-lg font-bold hover:from-yellow-400 hover:to-yellow-300 transition-all duration-300 shadow-2xl hover:shadow-yellow-500/25 hover:scale-105 transform"
              >
                <span className="flex items-center justify-center">
                  Shop Now
                  <span className="ml-2 group-hover:translate-x-1 transition-transform">
                    <FaArrowRight />
                  </span>
                </span>
              </Link>

              <button className="group w-full sm:w-auto bg-white/10 backdrop-blur-sm text-white px-10 py-4 rounded-full text-lg font-bold hover:bg-white/20 transition-all duration-300 border border-white/30 hover:border-white/50 hover:scale-105 transform">
                <span className="flex items-center justify-center">
                  Browse Categories
                  <span className="ml-2 group-hover:rotate-12 transition-transform">
                    <FaStore />
                  </span>
                </span>
              </button>
            </div>

            {/* Product Categories Preview */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-2xl mx-auto">
              {[
                { icon: FaMobile, label: "Mobiles", count: "500+" },
                { icon: FaLaptop, label: "Laptops", count: "200+" },
                { icon: FaHeadset, label: "Audio", count: "300+" },
                { icon: FaStore, label: "Accessories", count: "1000+" },
              ].map((category, index) => (
                <div
                  key={index}
                  className="bg-white/5 backdrop-blur-sm rounded-2xl p-4 border border-white/10 hover:bg-white/10 transition-all duration-300 cursor-pointer hover:scale-105 transform"
                >
                  <div className="text-2xl text-yellow-400 mx-auto mb-2 flex justify-center">
                    <category.icon />
                  </div>
                  <p className="text-white font-semibold text-sm">
                    {category.label}
                  </p>
                  <p className="text-gray-400 text-xs">{category.count}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Features Section */}
      <div className="py-24 bg-gradient-to-br from-gray-50 to-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-20">
            <div className="inline-flex items-center px-4 py-2 bg-purple-100 rounded-full text-purple-800 mb-4">
              <FaStar />
              <span className="ml-2 text-sm font-semibold">Why Choose Us</span>
            </div>
            <h2 className="text-4xl md:text-5xl font-black text-gray-900 mb-6">
              Why Choose{" "}
              <span className="bg-gradient-to-r from-purple-600 to-blue-600 bg-clip-text text-transparent">
                ElectroShop?
              </span>
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Your trusted partner for premium electronics with unmatched
              service and quality
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                icon: FaShieldAlt,
                title: "Premium Quality",
                description:
                  "Only authentic products from trusted brands with lifetime warranty",
                bgColor: "bg-blue-50",
                iconColor: "text-blue-600",
              },
              {
                icon: FaTruck,
                title: "Fast Delivery",
                description:
                  "Same-day delivery available with secure packaging and tracking",
                bgColor: "bg-green-50",
                iconColor: "text-green-600",
              },
              {
                icon: FaHeadset,
                title: "24/7 Support",
                description:
                  "Round-the-clock customer service with expert technical assistance",
                bgColor: "bg-purple-50",
                iconColor: "text-purple-600",
              },
            ].map((feature, index) => (
              <div
                key={index}
                className="group relative bg-white rounded-3xl shadow-lg hover:shadow-2xl transition-all duration-500 overflow-hidden hover:-translate-y-2 transform"
              >
                <div className="absolute inset-0 bg-gradient-to-br from-blue-500/5 to-purple-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>

                <div className="relative p-8 text-center">
                  <div
                    className={`w-20 h-20 ${feature.bgColor} rounded-2xl flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform duration-300`}
                  >
                    <div className={`text-4xl ${feature.iconColor}`}>
                      <feature.icon />
                    </div>
                  </div>

                  <h3 className="text-2xl font-bold mb-4 text-gray-900 group-hover:text-gray-800 transition-colors">
                    {feature.title}
                  </h3>

                  <p className="text-gray-600 leading-relaxed group-hover:text-gray-700 transition-colors">
                    {feature.description}
                  </p>

                  <div className="mt-6">
                    <div className="inline-flex items-center text-sm font-semibold bg-gradient-to-r from-purple-600 to-blue-600 bg-clip-text text-transparent group-hover:scale-105 transition-transform cursor-pointer">
                      Learn More
                      <span className="ml-2 group-hover:translate-x-1 transition-transform">
                        <FaArrowRight />
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Stats Section */}
      <div className="py-20 bg-gradient-to-r from-purple-900 via-blue-900 to-purple-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            {[
              { number: "50K+", label: "Happy Customers" },
              { number: "2000+", label: "Products" },
              { number: "99%", label: "Satisfaction Rate" },
              { number: "24/7", label: "Support" },
            ].map((stat, index) => (
              <div key={index} className="group cursor-pointer">
                <div className="text-4xl md:text-5xl font-black text-white mb-2 group-hover:scale-110 transition-transform duration-300">
                  {stat.number}
                </div>
                <div className="text-gray-300 font-medium group-hover:text-yellow-400 transition-colors">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Newsletter Section */}
      <div className="py-20 bg-gradient-to-br from-gray-50 to-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h3 className="text-3xl font-bold text-gray-900 mb-4">
            Stay Updated with Latest Deals
          </h3>
          <p className="text-lg text-gray-600 mb-8">
            Subscribe to our newsletter and never miss amazing electronics deals
          </p>
          <div className="flex flex-col sm:flex-row max-w-md mx-auto gap-4">
            <input
              type="email"
              placeholder="Enter your email"
              className="flex-1 px-4 py-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent"
            />
            <button className="bg-gradient-to-r from-purple-600 to-blue-600 text-white px-8 py-3 rounded-lg font-semibold hover:from-purple-700 hover:to-blue-700 transition-all duration-300 hover:scale-105 transform">
              Subscribe
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Home;
import React from "react";

const About = () => {
  return (
    <div className="container mx-auto px-4 my-20">
      {/* Hero Section */}
      <section className="flex flex-col md:flex-row items-center gap-8 mb-16 ">
        <div className="md:w-1/2 text-center md:text-left">
          <h1 className="text-4xl font-bold mb-4">About ElectroShop</h1>
          <p className="text-gray-600 mb-6">
            At ElectroShop, we bring you the latest and greatest electronics at
            unbeatable prices. From headphones to laptops, smartwatches to
            gaming accessories, we make shopping easy and fun.
          </p>
          <p className="text-gray-600 mb-6">
            Our mission is to provide high-quality electronics with fast
            delivery and excellent customer service. Join thousands of happy
            customers who trust us for their tech needs.
          </p>
        </div>
        <div className="md:w-1/2 flex justify-center">
          <img
            src="https://media.istockphoto.com/id/902712600/photo/television-smart-tvs-4k-ultra-hd-display-on-shelves-in-eletronic-department-store-blur.webp?a=1&b=1&s=612x612&w=0&k=20&c=d8YqJSZVOvTYI_6pldcamsOuUYnuZf6pgY5Wk_KW6rw="
            alt="Electronics"
            className="w-64 h-64 rounded-xl object-cover shadow-lg"
          />
        </div>
      </section>

      {/* Stats Section */}
      <section className="mb-16 grid sm:grid-cols-2 md:grid-cols-4 gap-8 text-center">
        <div className="bg-white p-6 rounded-xl shadow hover:shadow-xl transition-shadow">
          <h2 className="text-3xl font-bold text-yellow-500">500+</h2>
          <p className="text-gray-600 mt-2">Products</p>
        </div>
        <div className="bg-white p-6 rounded-xl shadow hover:shadow-xl transition-shadow">
          <h2 className="text-3xl font-bold text-yellow-500">10k+</h2>
          <p className="text-gray-600 mt-2">Happy Customers</p>
        </div>
        <div className="bg-white p-6 rounded-xl shadow hover:shadow-xl transition-shadow">
          <h2 className="text-3xl font-bold text-yellow-500">99%</h2>
          <p className="text-gray-600 mt-2">Positive Reviews</p>
        </div>
        <div className="bg-white p-6 rounded-xl shadow hover:shadow-xl transition-shadow">
          <h2 className="text-3xl font-bold text-yellow-500">24/7</h2>
          <p className="text-gray-600 mt-2">Support</p>
        </div>
      </section>
    </div>
  );
};

export default About;
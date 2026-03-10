import React, { useState, useEffect } from "react";
import { productsData } from "../data/data";
import Nav from "../Components/Nav";
import { FaCheckCircle, FaShoppingCart } from "react-icons/fa";
import Footer from "../Components/Footer";

const Product = () => {
  const [products, setProducts] = useState([]);
  const [search, setSearch] = useState("");
  const [brand, setBrand] = useState("All");
  const [category, setCategory] = useState("All");

  const [addedProduct, setAddedProduct] = useState(null);

  useEffect(() => {
    setProducts(productsData);
  }, []);

  const handleAddToCart = (product) => {
    const cart = JSON.parse(localStorage.getItem("cart")) || [];
    if (!cart.find((p) => p.id === product.id)) {
      localStorage.setItem("cart", JSON.stringify([...cart, product]));
    }
    setAddedProduct(product.id);
    setTimeout(() => setAddedProduct(null), 5000);
  };

  // Filter products
  const filteredProducts = products.filter((product) => {
    const matchSearch = product.name
      .toLowerCase()
      .includes(search.toLowerCase());
    const matchBrand = brand === "All" || product.brand === brand;
    const matchCategory = category === "All" || product.category === category;
    return matchSearch && matchBrand && matchCategory;
  });

  return (
    <div className="bg-[#071617] min-h-screen">
      <Nav />

      <div className="container mx-auto p-8">
        <h2 className="text-4xl font-bold my-6  text-[#2ca296] tracking-tight text-center">
            Belleville Dental Care Products
          </h2>

        {/* 🔎 Search */}
        <div className="flex justify-center mb-6">
          <input
            type="text"
            placeholder="Search products..."
            className="w-80 px-4 py-2 border rounded-full shadow text-white bg-transparent"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>

        {/* 🏷 Brand Filter */}
        <div className="flex flex-wrap justify-center gap-3 mb-6">
          {[
            "All",
            "Oral-B",
            "Colgate",
            "Listerine",
            "Crest",
            "Sensodyne",
            "GUM",
            "Philips",
          ].map((b) => (
            <button
              key={b}
              onClick={() => setBrand(b)}
              className={`px-4 py-2 rounded-full border ${
                brand === b ? "bg-black text-white" : "bg-white"
              }`}
            >
              {b}
            </button>
          ))}
        </div>

        {/* 🧴 Category Filter */}
        <div className="flex flex-wrap justify-center gap-3 mb-10">
          {[
            "All",
            "Toothbrush",
            "Toothpaste",
            "Floss",
            "Mouthwash",
            "Whitening",
            "Braces Care",
          ].map((c) => (
            <button
              key={c}
              onClick={() => setCategory(c)}
              className={`px-4 py-2 rounded-full border ${
                category === c ? "bg-teal-600 text-white" : "bg-white"
              }`}
            >
              {c}
            </button>
          ))}
        </div>

        {/* 🛍 Product Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6" data-aos="fade-up">
          {filteredProducts.map((product) => {
            const isAdded = addedProduct === product.id;

            return (
              <div
                key={product.id}
                className="bg-[#0d1f21] border-2 border-[#1f3a36] p-6 rounded-2xl hover:scale-105 transition duration-300 relative flex flex-col"
              >
                <img
                  src={product.image}
                  alt={product.name}
                  className="w-full h-56 object-cover rounded-lg"
                />

                <h3 className="text-lg font-semibold mt-4 text-[#2ca296]">
                  {product.name}
                </h3>

                <p className="text-gray-400">{product.brand}</p>

                <p className="text-teal-400 font-bold mt-2">${product.price}</p>

                <button
                  onClick={() => handleAddToCart(product)}
                  className="mt-4 w-full py-2 rounded-lg flex items-center justify-center gap-2 transition duration-300 bg-white text-black hover:bg-[#2ca296]"
                >
                  <FaShoppingCart /> Add to Cart
                </button>

                {/* Slide-down Notification */}
                <div
                  className={`mt-2 flex items-center justify-center gap-2 bg-[#0d1f21] border border-[#2ca296] text-[#2ca296] px-3 py-1 rounded-lg text-sm transform transition-all duration-500 ${
                    isAdded ? "opacity-100 translate-y-0" : "opacity-0 -translate-y-4"
                  }`}
                >
                  <FaCheckCircle /> {product.name} added to cart
                </div>
              </div>
            );
          })}
        </div>
      </div>
      <Footer />
    </div>
  );
};

export default Product;
import React, { useEffect, useState } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/pagination";
import { Pagination } from "swiper/modules";
import AOS from "aos";
import "aos/dist/aos.css";
import { useNavigate } from "react-router-dom";

function ShopPage() {
  const [categories, setCategories] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [products, setProducts] = useState([]);
  const [loadingCategories, setLoadingCategories] = useState(true);
  const [loadingProducts, setLoadingProducts] = useState(true);
  const [error, setError] = useState(null);
  const [sortOption, setSortOption] = useState(""); // New state for sorting

  const navigate = useNavigate();
  useEffect(() => {
    AOS.init({
      offset: 70,
      duration: 500,
      delay: 100,
    });

    fetchCategories();
    fetchProducts();
  }, []);

  const fetchCategories = async () => {
    try {
      const response = await fetch("http://localhost:8000/api/categories/");
      if (!response.ok) {
        throw new Error("Failed to fetch categories");
      }
      const data = await response.json();
      setCategories(data.results); // 'results' array use karni hai
      setLoadingCategories(false);
    } catch (error) {
      setError(error.message);
      setLoadingCategories(false);
    }
  };

  const fetchProducts = async () => {
    try {
      const response = await fetch("http://localhost:8000/api/products/");
      if (!response.ok) {
        throw new Error("Failed to fetch products");
      }
      const data = await response.json();
      setProducts(data.results); // 'results' array use karni hai
      setLoadingProducts(false);
    } catch (error) {
      setError(error.message);
      setLoadingProducts(false);
    }
  };

  const handleCategoryClick = (categoryName) => {
    setSelectedCategory(categoryName);
  };

  const filteredProducts =
    selectedCategory === "All"
      ? products
      : products.filter((product) => product.category_name === selectedCategory);

  // Sorting logic
  const sortProducts = (productsToSort) => {
    const sorted = [...productsToSort];
    if (sortOption === "lowToHigh") {
      sorted.sort((a, b) => a.price - b.price);
    } else if (sortOption === "highToLow") {
      sorted.sort((a, b) => b.price - a.price);
    } else if (sortOption === "aToZ") {
      sorted.sort((a, b) => a.name.localeCompare(b.name));
    } else if (sortOption === "zToA") {
      sorted.sort((a, b) => b.name.localeCompare(a.name));
    }
    return sorted;
  };

  const sortedProducts = sortProducts(filteredProducts);

  if (loadingCategories || loadingProducts) {
    return <p className="text-center mt-10">Loading...</p>;
  }

  if (error) {
    return <p className="text-center mt-10">Error: {error}</p>;
  }

  return (
    <div className="shop-page px-4 md:px-10 py-6">
      {/* WOMAN Heading */}
      <h1 className="text-3xl font-semibold text-center mb-8">Shop</h1>

      {/* Categories Slider */}
      <div className="category-slider-container mb-12">
        <Swiper
          slidesPerView="auto"
          spaceBetween={20}
          grabCursor={true}
          pagination={{ clickable: true }}
          modules={[Pagination]}
          className="category-slider"
        >
          {/* All Button */}
          <SwiperSlide className="w-auto">
            <div
              className={`flex flex-col items-center cursor-pointer ${
                selectedCategory === "All" ? "text-blue-500" : ""
              }`}
              onClick={() => handleCategoryClick("All")}
            >
              <div className="w-24 h-24 rounded-full overflow-hidden border-2 border-gray-300 flex items-center justify-center bg-gray-100">
                <span className="text-lg font-semibold">All</span>
              </div>
              <p className="text-sm mt-2 text-center">All</p>
            </div>
          </SwiperSlide>

          {/* Dynamic Categories */}
          {categories.map((category) => (
            <SwiperSlide key={category.id} className="w-auto">
              <div
                className={`flex flex-col items-center cursor-pointer ${
                  selectedCategory === category.name ? "text-blue-500" : ""
                }`}
                onClick={() => handleCategoryClick(category.name)}
              >
                <div className="w-24 h-24 rounded-full overflow-hidden border-2 border-gray-300">
                  <img
                    src={category.image}
                    alt={category.name}
                    className="w-full h-full object-cover"
                  />
                </div>
                <p className="text-sm mt-2 text-center">{category.name}</p>
                {/* <p className="text-sm mt-2 text-center">{category.price}</p> */}
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>

      {/* Sort Dropdown */}
      <div className="flex justify-end mb-6">
        <select
          value={sortOption}
          onChange={(e) => setSortOption(e.target.value)}
          className="border p-2 rounded"
        >
          <option value="">Sort By</option>
          <option value="lowToHigh">Price: Low to High</option>
          <option value="highToLow">Price: High to Low</option>
          <option value="aToZ">Name: A to Z</option>
          <option value="zToA">Name: Z to A</option>
        </select>
      </div>

      {/* Products List */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
        {sortedProducts.length === 0 ? (
          <p className="col-span-full text-center">No products found.</p>
        ) : (
          sortedProducts.map((product) => (
            <div
              key={product.id}
              className="cursor-pointer border rounded-lg overflow-hidden shadow hover:shadow-md transition duration-300"
              data-aos="fade-up"
              onClick={() => navigate(`/product/${product.id}`)}
            >
              <div className="w-full h-40 bg-gray-100 flex items-center justify-center overflow-hidden">
                <img
                  src={
                    product.images.length > 0
                      ? product.images[0].image
                      :
                     "../../public/assets/shop-by-catagory/sbc-accessories_7ae208fe-1be3-4922-add6-3b7956108ce1.webp"
                  }
                  alt={product.name}
                  className="object-cover w-full h-full"
                />
              </div>
              <div className="p-2 text-center">
                <h2 className="text-sm font-medium">{product.name}</h2>
                <h2 className="text-sm font-medium">Rs {product.price}</h2>

              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}

export default ShopPage;

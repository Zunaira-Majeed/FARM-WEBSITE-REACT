import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";

const CategoryProducts = () => {
  const { id: categoryName } = useParams(); // id = category name
  const [products, setProducts] = useState([]);
  const [sortOption, setSortOption] = useState("default");

  useEffect(() => {
    const fetchCategoryProducts = async () => {
      try {
        const response = await fetch(
          `http://localhost:8000/api/products/?category=${categoryName}`
        );
        const data = await response.json();
        setProducts(data.results);
      } catch (error) {
        console.error("Error fetching category products:", error);
      }
    };

    fetchCategoryProducts();
  }, [categoryName]);

  // Sorting Logic
  const getSortedProducts = () => {
    let sorted = [...products];
    if (sortOption === "price-asc") {
      sorted.sort((a, b) => parseFloat(a.price) - parseFloat(b.price));
    } else if (sortOption === "price-desc") {
      sorted.sort((a, b) => parseFloat(b.price) - parseFloat(a.price));
    } else if (sortOption === "name-asc") {
      sorted.sort((a, b) => a.name.localeCompare(b.name));
    } else if (sortOption === "name-desc") {
      sorted.sort((a, b) => b.name.localeCompare(a.name));
    }
    return sorted;
  };

  return (
    <div className="bg-[#fff] pb-14 text-center flex flex-col justify-center items-center w-full">
      <h3 className="capitalize leading-8 font-semibold tablet:font-bold mobile:text-1xl tablet:text-2xl sm:text-[24px] min-w-[25%] mb-6 pb-[2px] border border-b-[2px] border-x-0 border-t-0 outline-none text-[#548C7B]">
        Products in {decodeURIComponent(categoryName)}
      </h3>

      <div className="mb-8">
        <select
          value={sortOption}
          onChange={(e) => setSortOption(e.target.value)}
          className="border border-gray-300 px-4 py-2 rounded text-sm text-gray-700 focus:outline-none"
        >
          <option value="default">Sort by</option>
          <option value="price-asc">Price: Low to High</option>
          <option value="price-desc">Price: High to Low</option>
          <option value="name-asc">Name: A-Z</option>
          <option value="name-desc">Name: Z-A</option>
        </select>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-6 px-4 w-full max-w-screen-xl">
        {getSortedProducts().map((product) => (
          <div key={product.id} className="flex flex-col gap-3 cursor-pointer">
            <img
              src={`${product.images[0]?.image}`}
              alt={product.name}
              className="w-full h-[200px] object-cover"
            />
            <p className="text-[#222] text-center text-[14px] font-semibold leading-[16px]">
              {product.name}
            </p>
            <p className="text-[13px] text-gray-500 text-center">
              {product.price} PKR
            </p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default CategoryProducts;

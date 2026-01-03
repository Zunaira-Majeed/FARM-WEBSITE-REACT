import { useState, useEffect } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import {
  Navigation,
  Pagination,
  Scrollbar,
  A11y,
  Autoplay,
  Zoom,
} from "swiper/modules";
import "swiper/css";
import "swiper/css/pagination";
import "swiper/css/navigation";
import "swiper/css/zoom";
import AOS from "aos";
import "aos/dist/aos.css";
import { Link } from "react-router-dom";

let ShopByCatagory = () => {
  // State to store categories
  const [categories, setCategories] = useState([]);

  // Fetch categories from the API
  useEffect(() => {
    // Fetch categories when the component mounts
    const fetchCategories = async () => {
      try {
        const response = await fetch("http://localhost:8000/api/categories/");
        const data = await response.json();
        setCategories(data.results); // Set the fetched categories in state
      } catch (error) {
        console.error("Error fetching categories:", error);
      }
    };
    fetchCategories();

    // Initialize AOS (Animation library)
    AOS.init({
      offset: 70,
      duration: 700,
      delay: 100,
    });
  }, []);

  return (
    <div className="bg-[#fff] pb-14 text-center flex flex-col justify-center items-center w-full">
      <h3 className="capitalize leading-8 font-medium tablet:font-semibold mobile:text-1xl tablet:text-2xl sm:text-[24px] min-w-[25%] mb-10 pb-[2px] border border-b-[2px] border-x-0 border-t-0 outline-none">
        SHOP BY CATEGORY
      </h3>
      <Swiper
        className="w-full"
        modules={[Navigation, Pagination, Scrollbar, A11y, Autoplay, Zoom]}
        spaceBetween={6}
        slidesPerView="auto"
        loop
        navigation
        zoom
        grabCursor={true}
        breakpoints={{
          md: {
            slidesPerView: 4,
            spaceBetween: 6,
          },
          iphone: {
            slidesPerView: 2,
            spaceBetween: 6,
          },
        }}
      >
        {categories.map((category, index) => {
          // Use the category's name and image (you'll need to handle image URL mapping)
          return (
            <SwiperSlide key={category.id} className="w-1/2 md:w-1/4">
              <div className="flex flex-col gap-3" data-aos="fade-up">
                <Link to={`/category/${encodeURIComponent(category.name)}`}>
                  <img src={category.image} alt={category.name} />
                </Link>
                <Link
                  to={`/category/${encodeURIComponent(category.name)}`}
                  className="text-[#222] text-center text-[14px] font-semibold leading-[16px]"
                >
                  {category.name}
                </Link>
              </div>
            </SwiperSlide>
          );
        })}
      </Swiper>
    </div>
  );
};

export default ShopByCatagory;

import React from "react";
import { NavLink } from "react-router-dom";
import { RxCross1 } from "react-icons/rx";
import AOS from "aos";
import "aos/dist/aos.css";
import { useEffect } from "react";

function MobNavBarLinks({ showmenuicon, setShowMenuIcon }) {
  useEffect(() => {
    AOS.init({
      offset: 70,
      duration: 700,
      delay: 100,
    });
  }, []);

  const handleMenuClick = () => {
    setShowMenuIcon(false); // menu ko close karega
  };

  return (
    <nav>
      {showmenuicon && (
        <div
          data-aos="fade-right"
          className="flex w-[94vw] h-[100vh] absolute top-0 left-0 z-50 lg:hidden"
        >
          <div className="py-[20px] h-[100vh] flex flex-col justify-start items-center gap-10 m-0 text-center bg-[#548C7B] w-[80vw] overflow-y-scroll">
            {/* Close Button */}
            <div className="w-[90%] flex justify-end">
              <RxCross1 size={20} color="#fff" onClick={handleMenuClick} />
            </div>

            {/* Links */}
            <NavLink
              to="/"
              className="font-medium text-[14px] text-white"
              onClick={handleMenuClick}
            >
              Home
            </NavLink>
            <NavLink
              to="/shop"
              className="font-medium text-[14px] text-white"
              onClick={handleMenuClick}
            >
              SHOP
            </NavLink>
            <NavLink
              to="/farming-guide"
              className="font-medium text-[14px] text-white"
              onClick={handleMenuClick}
            >
              FARMING GUIDE
            </NavLink>
            <NavLink
              to="/learn-more"
              className="font-medium text-[14px] text-white"
              onClick={handleMenuClick}
            >
              ABOUT
            </NavLink>
            <NavLink
              to="/contact"
              className="font-medium text-[14px] text-white"
              onClick={handleMenuClick}
            >
              CONTACT
            </NavLink>
          </div>
        </div>
      )}
    </nav>
  );
}

export default MobNavBarLinks;

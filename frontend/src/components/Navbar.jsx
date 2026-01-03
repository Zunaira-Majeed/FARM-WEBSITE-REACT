import React from "react";
import CartCountBadge from "./CartCountBadge";
import { IoIosSearch } from "react-icons/io";
import { MdOutlineShoppingBag } from "react-icons/md";
import NavbarLinks from "./NavbarLinks";
import { useAuth } from "./Context/AuthContext";
import { Link } from "react-router-dom";

function Navbar() {
  const { isAuthenticated, logout } = useAuth(); // Context handles logout

  return (
    <div className="sticky top-0 bg-[#548C7B] z-10 w-full">
      <div className="w-full hidden lg:block">
        <div className="flex justify-between items-center m-0 px-14 py-5">
          {/* logo */}
          <h1 className="text-4xl font-bold text-white tracking-wider">
            GreenHarvest
          </h1>

          {/* search bar */}
          {/* <div className="relative w-full max-w-[500px]">
            <input
              className="bg-[#f2f3f5] border-slate-300 border-[1px] px-6 py-3 rounded-[6px] w-full capitalize font-medium text-[12px] leading-[14px] placeholder:text-black tracking-wide"
              type="text"
              placeholder="Search"
            />
            <IoIosSearch
              className="absolute top-0 right-0 mt-4 mr-3 text-gray-500"
              size={20}
            />
          </div> */}

          {/* login/logout and cart */}
          <div className="flex gap-x-[30px]">
            <div className="icon_wrapper text-white">
              {isAuthenticated ? (
                <button
                  onClick={logout}
                  className="text-[16px] font-medium"
                >
                  Logout
                </button>
              ) : (
                <Link to="/login" className="text-[16px] font-medium">
                  Login
                </Link>
              )}
            </div>

            <a href="/cart" className="icon_wrapper relative text-white">
              <MdOutlineShoppingBag size={30} />
              <CartCountBadge size="w-[20px] h-[20px]" />
            </a>
          </div>
        </div>
      </div>

      <NavbarLinks />
    </div>
  );
}

export default Navbar;

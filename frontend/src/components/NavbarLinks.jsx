import React from "react";
import { NavLink } from "react-router-dom";

function NavbarLinks() {
  return (
    <nav>
      <div className="sticky w-full hidden lg:block">
        <div className="sticky flex justify-center items-center gap-8 m-0 px-12 py-4 border-t-[0px] border-black text-center max-auto">
          <NavLink
            to="/"
            activeclassname="active"
            replace
            className="font-medium text-[12px] text-white leading-[14px]"
          >
            Home
          </NavLink>
          <NavLink
            to="/shop"
            activeclassname="active"
            className="font-medium text-[12px]  text-white leading-[14px]"
          >
            SHOP
          </NavLink>
          <NavLink
            to="/farming-guide"
            activeclassname="active"
            replace
            className="font-medium text-[12px]  text-white leading-[14px]"
          >
            FARMING GUIDE
          </NavLink>
          <NavLink
            to="/learn-more"
            activeclassname="active"
            replace
            className="font-medium text-[12px]  text-white leading-[14px]"
          >
            ABOUT
          </NavLink>
          <NavLink
            to="/contact"
            activeclassname="active"
            replace
            className="font-medium text-[12px]  text-white leading-[14px]"
          >
            CONTACT
          </NavLink>

        </div>
      </div>
      {/* </div> */}
    </nav>
  );
}

export default NavbarLinks;

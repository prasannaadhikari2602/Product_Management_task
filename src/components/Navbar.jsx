import React from "react";
import { NavLink } from "react-router-dom";

const Navbar = () => {
  return (
    <div className="h-20 bg-black justify-between items-center px-7 w-full text-white flex sticky top-0 z-50">
      <h3 className="text-amber-500 text-xl font-bold">Product Management</h3>
      <div className="flex gap-10">
        
        <NavLink
          to="/products"
          className="hover:text-amber-500 transition-all duration-300 ease-in-out"
        >
          Products
        </NavLink>
       
      </div>

    </div>
  );
};

export default Navbar;

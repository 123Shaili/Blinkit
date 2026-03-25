import React from "react";
import { Search, ChevronDown, ShoppingCart, Menu } from "lucide-react";

const Navbar = () => {
  return (
    <div className="w-full bg-white shadow-sm">
      
      {/* Top Navbar */}
      <div className="flex items-center justify-between px-6 py-3">
        
        {/* Left Section */}
        <div className="flex items-center gap-6">
          
          {/* Logo */}
          <h1 className="text-yellow-400 font-bold text-3xl tracking-tight">
            blinkit
          </h1>

          {/* Delivery Info */}
          <div className="flex flex-col leading-tight cursor-pointer">
            <div className="flex items-center gap-1 font-semibold text-sm">
              Delivery in 9 minutes
              <ChevronDown size={16} />
            </div>
            <p className="text-xs text-gray-500 truncate max-w-[180px]">
              130A, near Mount Carmel School...
            </p>
          </div>
        </div>

        {/* Search Bar */}
        <div className="flex items-center w-[40%] bg-gray-100 px-4 py-2 rounded-lg">
          <Search className="text-gray-500" size={18} />
          <input
            type="text"
            placeholder='Search "bread"'
            className="bg-transparent outline-none ml-2 w-full text-sm"
          />
        </div>

        {/* Right Section */}
        <div className="flex items-center gap-6">
          
          {/* Login */}
          <button className="text-gray-700 font-medium hover:text-black">
            Login
          </button>

          {/* Cart */}
          <button className="flex items-center gap-2 bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700">
            <ShoppingCart size={18} />
            <span className="font-medium">Cart</span>
            <span className="bg-white text-green-600 text-xs px-2 py-0.5 rounded-full">
              2
            </span>
          </button>

        </div>
      </div>

      {/* Categories Bar */}
      <div className="flex items-center gap-6 px-6 py-2 border-t text-sm overflow-x-auto">
        
        {/* Categories Button */}
        <button className="flex items-center gap-2 font-medium">
          <Menu size={18} />
          All Categories
        </button>

        {/* Category Items */}
        <div className="flex gap-6 whitespace-nowrap">
          <span className="cursor-pointer hover:text-green-600">Fruits & Vegetables</span>
          <span className="cursor-pointer hover:text-green-600">Dairy & Breakfast</span>
          <span className="cursor-pointer hover:text-green-600">Snacks</span>
          <span className="cursor-pointer hover:text-green-600">Beverages</span>
          <span className="cursor-pointer hover:text-green-600">Personal Care</span>
          <span className="cursor-pointer hover:text-green-600">Household</span>
        </div>

      </div>
    </div>
  );
};

export default Navbar;
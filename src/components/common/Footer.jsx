import React from "react";

const Footer = () => {
  const usefulLinks = [
    "Blog", "Privacy", "Terms", "FAQs", "Security", "Contact",
    "Partner", "Franchise", "Seller", "Warehouse", "Deliver", "Resources",
    "Recipes", "Bistro", "District", "Blinkit Ambulance"
  ];

  const categories = [
    "Vegetables & Fruits", "Cold Drinks & Juices", "Bakery & Biscuits",
    "Dry Fruits, Masala & Oil", "Paan Corner", "Pharma & Wellness",
    "Personal Care", "Magazines", "Electronics & Electricals",
    "Toys & Games", "Rakhi Gifts",

    "Dairy & Breakfast", "Instant & Frozen Food", "Sweet Tooth",
    "Sauces & Spreads", "Organic & Premium", "Cleaning Essentials",
    "Pet Care", "Kitchen & Dining", "Stationery Needs", "Print Store",

    "Munchies", "Tea, Coffee & Milk Drinks", "Atta, Rice & Dal",
    "Chicken, Meat & Fish", "Baby Care", "Home Furnishing & Decor",
    "Beauty & Cosmetics", "Fashion & Accessories", "Books", "E-Gift Cards"
  ];

  return (
    <div className="bg-gray-100 px-6 py-10 mt-10">
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
        
        {/* Useful Links */}
        <div>
          <h2 className="font-semibold text-lg mb-4">Useful Links</h2>
          
          <div className="grid grid-cols-2 gap-2 text-gray-600 text-sm">
            {usefulLinks.map((item, index) => (
              <p key={index} className="cursor-pointer hover:text-black">
                {item}
              </p>
            ))}
          </div>
        </div>

        {/* Categories */}
        <div>
          <div className="flex items-center gap-3 mb-4">
            <h2 className="font-semibold text-lg">Categories</h2>
            <span className="text-green-600 text-sm cursor-pointer">
              see all
            </span>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 gap-2 text-gray-600 text-sm">
            {categories.map((item, index) => (
              <p key={index} className="cursor-pointer hover:text-black">
                {item}
              </p>
            ))}
          </div>
        </div>

      </div>
    </div>
  );
};

export default Footer;
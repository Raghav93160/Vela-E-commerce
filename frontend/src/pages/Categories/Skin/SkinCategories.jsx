import { useRef } from "react";
import { Link } from "react-router-dom";

const categories = [
  { id: 1, name: "All", image: "images/Skin/Skin Categorioes/skin-1.jpeg" },
  { id: 2, name: "Serum", image: "images/Skin/Skin Categorioes/Serums.jpeg" },
  { id: 3, name: "Moisturizer", image: "images/Skin/Skin Categorioes/Moisturisers.jpeg" },
  { id: 4, name: "Sunscreen", image: "images/Skin/Skin Categorioes/Sunscreen.jpeg" },
  { id: 5, name: "Cleanser", image: "images/Skin/Skin Categorioes/Cleansers.jpeg" },
  { id: 6, name: "Face Mask", image: "images/Skin/Skin Categorioes/Masks.jpeg" },
];

const SkinCategories = () => {
  const scrollContainerRef = useRef(null);

  // Scroll Function
  const scroll = (direction) => {
    if (!scrollContainerRef.current) return;

    const scrollAmount = 300;
    const currentScroll = scrollContainerRef.current.scrollLeft;

    scrollContainerRef.current.scrollTo({
      left: direction === "left" ? currentScroll - scrollAmount : currentScroll + scrollAmount,
      behavior: "smooth",
    });
  };

  return (
    <section className="py-12 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Header */}
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-3xl font-normal text-gray-900 tracking-tight">
            Top Categories
          </h2>

          {/* Arrow Buttons */}
          <div className="hidden md:flex gap-2">
            <button
              onClick={() => scroll("left")}
              className="p-2 rounded-full border border-gray-200 hover:bg-gray-100 transition"
            >
              <svg width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M15 18 L9 12 L15 6" />
              </svg>
            </button>

            <button
              onClick={() => scroll("right")}
              className="p-2 rounded-full border border-gray-200 hover:bg-gray-100 transition"
            >
              <svg width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M9 18 L15 12 L9 6" />
              </svg>
            </button>
          </div>
        </div>

        {/* Categories Scroll List */}
        <div
          ref={scrollContainerRef}
          className="flex gap-6 overflow-x-auto pb-4 snap-x scrollbar-hide"
          style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}
        >
          {categories.map((category) => (
            <Link to={`/skincare-products/${category.name.toLowerCase().replace(/\s+/g, '-')}`} key={category.id} className="flex-none w-40 md:w-56 group cursor-pointer snap-start">
              <div className="relative aspect-square overflow-hidden bg-gray-100 mb-3 rounded-lg">
                <img
                  src={category.image}
                  alt={category.name}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/5 transition" />
              </div>

              <h3 className="text-base font-medium text-gray-900 group-hover:text-gray-600 transition">
                {category.name}
              </h3>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
};

export default SkinCategories;
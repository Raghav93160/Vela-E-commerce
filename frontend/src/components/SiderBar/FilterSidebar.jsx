import React from 'react';

const FilterSidebar = ({ filters, onFilterChange, onReset }) => {
  return (
    <div className="w-64 bg-white p-6 border-r space-y-4">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-lg font-bold">Filters</h2>
        <button
          className="text-gray-500 text-sm hover:text-pink-600"
          onClick={onReset}
        >
          Reset
        </button>
      </div>

      {/* Category */}
      <div>
        <h3 className="font-semibold text-gray-800 mb-2">Category</h3>
        <input
          type="text"
          placeholder="Enter category"
          value={filters.category}
          onChange={(e) => onFilterChange('category', e.target.value)}
          className="w-full p-2 border rounded text-sm focus:outline-none focus:ring-2 focus:ring-pink-500"
        />
      </div>

      {/* Brand */}
      <div>
        <h3 className="font-semibold text-gray-800 mb-2">Brand</h3>
        <input
          type="text"
          placeholder="Enter brand"
          value={filters.brand}
          onChange={(e) => onFilterChange('brand', e.target.value)}
          className="w-full p-2 border rounded text-sm focus:outline-none focus:ring-2 focus:ring-pink-500"
        />
      </div>

      {/* Price */}
      <div>
        <h3 className="font-semibold text-gray-800 mb-2">Price</h3>
        <div className="flex space-x-2">
          <input
            type="number"
            placeholder="Min"
            value={filters.priceMin}
            onChange={(e) => onFilterChange('priceMin', e.target.value)}
            className="w-1/2 p-2 border rounded text-sm focus:outline-none focus:ring-2 focus:ring-pink-500"
          />
          <input
            type="number"
            placeholder="Max"
            value={filters.priceMax}
            onChange={(e) => onFilterChange('priceMax', e.target.value)}
            className="w-1/2 p-2 border rounded text-sm focus:outline-none focus:ring-2 focus:ring-pink-500"
          />
        </div>
      </div>

      {/* Discount */}
      <div>
        <h3 className="font-semibold text-gray-800 mb-2">Discount (%)</h3>
        <div className="flex space-x-2">
          <input
            type="number"
            placeholder="Min"
            value={filters.discountMin}
            onChange={(e) => onFilterChange('discountMin', e.target.value)}
            className="w-1/2 p-2 border rounded text-sm focus:outline-none focus:ring-2 focus:ring-pink-500"
          />
          <input
            type="number"
            placeholder="Max"
            value={filters.discountMax}
            onChange={(e) => onFilterChange('discountMax', e.target.value)}
            className="w-1/2 p-2 border rounded text-sm focus:outline-none focus:ring-2 focus:ring-pink-500"
          />
        </div>
      </div>
    </div>
  );
};

export default FilterSidebar;

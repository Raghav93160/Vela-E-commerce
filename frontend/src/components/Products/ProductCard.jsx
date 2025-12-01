// components/ProductListing/ProductCard.jsx

const ProductCard = ({ product }) => {
  
  return (
    <div className="bg-white rounded-lg shadow-md p-4 hover:shadow-lg transition">
      {/* Badge */}
      <div className="flex justify-between items-start mb-2">
        {/* <span className="bg-pink-100 text-pink-700 text-xs font-bold px-2 py-1 rounded">
          {product.badge || "ONLY ON TBM"}
        </span> */}
      </div>

     {/* Product Image */}
<div className="relative h-48 w-full mb-4   rounded-md bg-gray-100">
  {product.image ? (
    <img
      src={`http://localhost:3000/uploads/${product.image}`}
      alt={product.name}
      className="h-full w-full object-cover rounded-md transition-transform duration-300 hover:scale-105"
      onError={(e) => {
        e.target.onerror = null;
        e.target.src = "https://via.placeholder.com/300x300?text=No+Image";
      }}
    />
  ) : (
    <div className="flex items-center justify-center h-full w-full text-gray-500 text-sm">
      No Image Available
    </div>
  )}
</div>


      {/* Product Details */}
      <h3 className="font-bold text-gray-800 mb-2 line-clamp-2">{product.name}</h3>
      <p className="text-gray-600 text-sm mb-2 line-clamp-2">{product.description}</p>
      
      {/* Price Section */}
      <div className="flex items-center space-x-2 mb-4">
        <span className="text-xl font-bold text-gray-900">₹{product.price}</span>
        <span className="text-gray-500 line-through text-sm">₹{product.originalPrice}</span>
        <span className="bg-red-100 text-red-700 text-xs font-bold px-2 py-1 rounded">
          {product.discount}% Off
        </span>
      </div>

      {/* Add to Bag Button */}
      <button className="w-full bg-pink-600 text-white py-2 rounded-md font-semibold hover:bg-pink-700 transition">
        Add to Bag
      </button>
    </div>
  );
};

export default ProductCard;
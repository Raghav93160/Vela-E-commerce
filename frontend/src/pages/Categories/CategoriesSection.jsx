const CategoriesSection = () => {
  const categories = [
    {
      name: 'Makeup',
      image: 'images/Categories/Make-up.jpeg',
      href: '/makeup'
    },
    {
      name: 'Skincare',
      image: 'images/Categories/Skin.jpeg',
      href: '/skincare'
    },
    {
      name: 'Hair',
      image: 'images/Categories/Hair.jpeg',
      href: '#hair'
    },
    {
      name: 'Fragrance',
      image: 'images/Categories/Fragrance.jpeg',
      href: '#fragrance'
    },
    {
      name: 'Bath & Body',
      image: 'images/Categories/Bath-and-Body.jpeg',
      href: '#bath-body'
    },
    {
      name: 'Men',
      image: 'images/Categories/Men.jpeg',
      href: '#men'
    }
  ];

  return (
    <div className="w-full bg-white py-8 sm:py-12 lg:py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="relative">
          <h2 className="text-3xl font-bold mb-4">Categories</h2>

          <div className="overflow-x-auto scrollbar-hide">
            <div className="flex gap-4 sm:gap-6 pb-4 min-w-min">

              {categories.map((category, index) => (
                <a
                  key={index}
                  href={category.href}
                  className="group flex-shrink-0 w-44 sm:w-52 lg:w-56"
                >
                  <div className="bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 transform hover:scale-105">
                    
                    <div className="relative aspect-square overflow-hidden bg-gray-100">
                      <img
                        src={category.image}
                        alt={category.name}
                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                        loading="lazy"
                      />
                      <div className="absolute inset-0 bg-black opacity-0 group-hover:opacity-10 transition-opacity duration-300" />
                    </div>

                    <div className="p-4 text-center">
                      <h3 className="text-base sm:text-lg font-medium text-gray-900 group-hover:text-gray-600 transition-colors duration-300">
                        {category.name}
                      </h3>
                    </div>

                  </div>
                </a>
              ))}

            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CategoriesSection;

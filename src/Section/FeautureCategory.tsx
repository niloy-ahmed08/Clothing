
const categories = [
  {
    name: "Casual Wear",
    image:
     "https://images.unsplash.com/photo-1617137968427-85924c800a22?w=700&q=85"
  },
  {
    name: "Punjabi",
    image:
      "https://images.unsplash.com/photo-1610030469983-98e550d6193c?w=700&q=85",
  },
  {
    name: "Shoes",
    image:
      "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=700&q=85",
  },
  {
    name: "Outerwear",
    image:
      "https://images.unsplash.com/photo-1551028719-00167b16eac5?w=700&q=85",
  },
  {
    name: "Women's Wear",
    image:
      "https://images.unsplash.com/photo-1483985988355-763728e1935b?w=700&q=85"
  },
  {
    name: "Accessories",
    image:
      "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=700&q=85",
  },
];

const FeautureCategory = () => {
  return (
    <section className="bg-white py-16 px-5 md:px-10 lg:px-16">
      <div className="max-w-7xl mx-auto">

        <div className="text-center mb-10">
          <p className="text-xs tracking-[4px] text-[#a47d67] uppercase mb-3">
            Explore AUREVÉ
          </p>

          <h2 className="text-4xl md:text-4xl font-bold text-gray-900">
            Featured Categories
          </h2>

          <p className="text-gray-500 text-sm mt-3">
            Discover styles that define your personality.
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-6 gap-4 md:gap-6">
          {categories.map((category) => (
            <div
              key={category.name}
              className="group relative h-64 md:h-80 lg:h-[380px] overflow-hidden rounded-xl cursor-pointer"
            >
              <img
                src={category.image}
                alt={category.name}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
              />

              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent" />

              <div className="absolute bottom-5 left-5 right-5 flex items-center justify-between">
                <h3 className="text-white text-lg md:text-xl font-medium">
                  {category.name}
                </h3>

              
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default FeautureCategory;

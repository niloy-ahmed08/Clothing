
import { FiArrowRight, FiPlay } from "react-icons/fi";
const categories = [
  {
    title: "Traditional Wear",
    image: "https://images.unsplash.com/photo-1610030469983-98e550d6193c?w=700&auto=format&fit=crop&q=90",
  },
  {
    title: "Modern Fashion",
    image: "https://images.unsplash.com/photo-1539109136881-3be0616acf4b?w=700&auto=format&fit=crop&q=90",
  },
  {
    title: "Festive Collection",
    image: "https://images.unsplash.com/photo-1529139574466-a303027c1d8b?w=700&auto=format&fit=crop&q=90",
  },
  {
    title: "Casual Wear",
    image: "https://images.unsplash.com/photo-1483985988355-763728e1935b?w=700&auto=format&fit=crop&q=90",
  },
  {
    title: "Western Style",
    image: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=700&auto=format&fit=crop&q=90",
  },
  {
    title: "Daily Essentials",
    image: "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=700&auto=format&fit=crop&q=90",
  },
];
const Banner = () => {
  return (
    <section className="bg-[#e2e2e2] px-4 py-10 md:px-8 lg:px-12">
      <div className="mx-auto max-w-[1300px]">

        {/* Hero Content */}
       

        {/* Fashion Categories */}
        <div className="mt-14">

          <div className="mb-8 text-center">
            <span className="text-4xl font-semibold uppercase  text-black">
              STYLE THAT SPEAKS FOR YOU.
            </span>

            <h2 className="mt-3 font-bold text-3xl text-[#25211e] md:text-4xl">
              Shop By Category
            </h2>

            <p className="mt-3 text-xl text-gray-400">
                Discover timeless fashion. Designed for every moment.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">

            {categories.map((category) => (
              <a
                href="/shop"
                key={category.title}
                className="group relative h-64 overflow-hidden rounded-xl bg-[#e8e0d7] sm:h-72"
              >
                <img
                  src={category.image}
                  alt={category.title}
                  loading="lazy"
                  className="h-full w-full object-cover transition duration-700 group-hover:scale-110"
                />

                <div className="absolute inset-0 bg-gradient-to-t from-black/65 via-transparent to-transparent" />

                <div className="absolute bottom-4 left-3 right-3 flex items-center justify-between gap-2 text-white">

                  <span className="text-xs font-medium sm:text-sm">
                    {category.title}
                  </span>

                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-white/70 transition duration-300 group-hover:bg-white group-hover:text-black">
                    <FiArrowRight size={16} />
                  </span>

                </div>
              </a>
            ))}

          </div>
        </div>

      </div>
    </section>
  );
};

export default Banner;

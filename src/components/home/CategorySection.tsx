import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { categories } from "@/data/products";

const CategorySection = () => {
  return (
    <section className="py-20 bg-background">
      <div className="container">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <span className="text-gold text-sm tracking-[0.3em] uppercase font-medium">
            Explore Our Collections
          </span>
          <h2 className="font-serif text-4xl md:text-5xl font-bold mt-2 text-navy">
            Shop by Category
          </h2>
        </motion.div>

        {/* Categories Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {categories.map((category, index) => (
            <motion.div
              key={category.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.2 }}
              viewport={{ once: true }}
            >
              <Link
                to={`/category/${category.slug}`}
                className="group block relative h-[500px] rounded-lg overflow-hidden"
              >
                {/* Image */}
                <img
                  src={category.image}
                  alt={category.name}
                  className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />

                {/* Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-navy via-navy/30 to-transparent opacity-80 group-hover:opacity-90 transition-opacity" />

                {/* Content */}
                <div className="absolute inset-0 flex flex-col justify-end p-8">
                  <motion.div
                    initial={{ y: 20 }}
                    whileHover={{ y: 0 }}
                    className="transform group-hover:-translate-y-2 transition-transform duration-300"
                  >
                    <h3 className="font-serif text-3xl font-bold text-white mb-2">
                      {category.name}
                    </h3>
                    <p className="text-white/80 mb-4">
                      {category.subcategories.slice(0, 3).join(" • ")}
                    </p>
                    <span className="inline-flex items-center gap-2 text-gold font-medium uppercase text-sm tracking-wider">
                      Explore Collection
                      <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-2" />
                    </span>
                  </motion.div>
                </div>

                {/* Decorative Border */}
                <div className="absolute inset-4 border border-white/20 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default CategorySection;

import { motion } from "framer-motion";
import { Link } from "react-router-dom";

const SpecialOffer = () => {
  return (
    <section className="py-20 relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0">
        <img
          src="https://images.unsplash.com/photo-1445205170230-053b83016050?w=1920&q=80"
          alt="Special Offer"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-navy/80" />
      </div>

      <div className="container relative z-10">
        <div className="max-w-3xl mx-auto text-center text-white">
          <motion.span
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-block text-gold text-sm tracking-[0.3em] uppercase font-medium mb-4"
          >
            Limited Time Offer
          </motion.span>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            viewport={{ once: true }}
            className="font-serif text-4xl md:text-6xl font-bold mb-6"
          >
            Up to <span className="text-gold">40% OFF</span>
            <br />
            Wedding Collection
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            viewport={{ once: true }}
            className="text-lg text-white/80 mb-8"
          >
            Celebrate your special day in style. Shop our exquisite bridal and
            wedding collection at incredible prices.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            viewport={{ once: true }}
          >
            <Link
              to="/category/women?sub=lehengas"
              className="btn-luxury inline-block"
            >
              <span>Shop Wedding Collection</span>
            </Link>
          </motion.div>

          {/* Countdown Timer (Static for now) */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            viewport={{ once: true }}
            className="flex justify-center gap-4 mt-12"
          >
            {[
              { value: "05", label: "Days" },
              { value: "12", label: "Hours" },
              { value: "45", label: "Minutes" },
              { value: "30", label: "Seconds" },
            ].map((item) => (
              <div key={item.label} className="text-center">
                <div className="w-16 h-16 md:w-20 md:h-20 bg-white/10 backdrop-blur-sm rounded-lg flex items-center justify-center mb-2">
                  <span className="font-serif text-2xl md:text-3xl font-bold text-gold">
                    {item.value}
                  </span>
                </div>
                <span className="text-xs uppercase tracking-wider text-white/60">
                  {item.label}
                </span>
              </div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default SpecialOffer;

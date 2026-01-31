import { motion } from "framer-motion";
import { Heart, Users, Star, Award } from "lucide-react";
import Layout from "@/components/layout/Layout";

const stats = [
  { icon: Users, value: "50,000+", label: "Happy Customers" },
  { icon: Star, value: "4.8", label: "Average Rating" },
  { icon: Heart, value: "100,000+", label: "Products Delivered" },
  { icon: Award, value: "10+", label: "Years Experience" },
];

const AboutPage = () => {
  return (
    <Layout>
      {/* Hero */}
      <div className="relative h-[50vh] overflow-hidden">
        <img
          src="https://images.unsplash.com/photo-1441984904996-e0b6ba687e04?w=1920&q=80"
          alt="About Us"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-navy/70" />
        <div className="absolute inset-0 flex items-center justify-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center text-white px-4"
          >
            <h1 className="font-serif text-4xl md:text-6xl font-bold mb-4">
              Our Story
            </h1>
            <p className="text-xl text-white/80 max-w-2xl mx-auto">
              Bringing premium fashion to every wardrobe since 2014
            </p>
          </motion.div>
        </div>
      </div>

      {/* Stats */}
      <div className="bg-gold py-12">
        <div className="container">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                viewport={{ once: true }}
                className="text-center text-navy"
              >
                <stat.icon className="h-8 w-8 mx-auto mb-3" />
                <p className="font-serif text-3xl font-bold">{stat.value}</p>
                <p className="text-sm font-medium">{stat.label}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>

      {/* Story */}
      <div className="container py-16 md:py-24">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <span className="text-gold text-sm tracking-[0.3em] uppercase font-medium">
              Who We Are
            </span>
            <h2 className="font-serif text-3xl md:text-4xl font-bold text-navy mt-2 mb-6">
              A Legacy of Fashion Excellence
            </h2>
            <div className="space-y-4 text-muted-foreground leading-relaxed">
              <p>
                Founded in 2014, Preehal's Paradise began as a small boutique with
                a vision to make premium fashion accessible to everyone. What
                started as a passion project has now grown into one of the most
                trusted names in ethnic and western fashion.
              </p>
              <p>
                We believe that every person deserves to look and feel their best.
                That's why we carefully curate our collections, selecting only the
                finest fabrics and designs that combine traditional craftsmanship
                with contemporary style.
              </p>
              <p>
                Our journey has been defined by our commitment to quality,
                authenticity, and customer satisfaction. From handwoven Banarasi
                sarees to modern western wear, we offer a diverse range of clothing
                for women, men, and children.
              </p>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="relative"
          >
            <div className="aspect-[4/5] rounded-lg overflow-hidden">
              <img
                src="https://images.unsplash.com/photo-1558171813-4c088753af8f?w=800&q=80"
                alt="Our Store"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="absolute -bottom-6 -left-6 w-48 h-48 bg-gold rounded-lg flex items-center justify-center p-6">
              <div className="text-center text-navy">
                <p className="font-serif text-4xl font-bold">10+</p>
                <p className="text-sm font-medium">Years of Trust</p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Values */}
      <div className="bg-muted py-16 md:py-24">
        <div className="container">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <span className="text-gold text-sm tracking-[0.3em] uppercase font-medium">
              What We Stand For
            </span>
            <h2 className="font-serif text-3xl md:text-4xl font-bold text-navy mt-2">
              Our Values
            </h2>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                title: "Quality First",
                description:
                  "We never compromise on quality. Every product goes through rigorous quality checks before reaching you.",
              },
              {
                title: "Customer Happiness",
                description:
                  "Your satisfaction is our priority. We go above and beyond to ensure you have the best shopping experience.",
              },
              {
                title: "Authentic Craftsmanship",
                description:
                  "We work directly with artisans and weavers to bring you authentic, handcrafted pieces that tell a story.",
              },
            ].map((value, index) => (
              <motion.div
                key={value.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                viewport={{ once: true }}
                className="bg-card p-8 rounded-lg text-center"
              >
                <div className="w-16 h-16 bg-gold/10 rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-gold font-serif text-2xl font-bold">
                    {index + 1}
                  </span>
                </div>
                <h3 className="font-serif text-xl font-bold text-navy mb-3">
                  {value.title}
                </h3>
                <p className="text-muted-foreground">{value.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </Layout>
  );
};

export default AboutPage;

import { motion } from "motion/react";
import { Heart, Award, Users, Store } from "lucide-react";

const features = [
  {
    icon: Heart,
    title: "Women-Owned & Community Driven",
    description:
      "Proudly owned and operated by women, creating a supportive and empowering environment for clients and staff alike.",
  },
  {
    icon: Award,
    title: "Highly Rated & Trusted",
    description:
      "4.7-star rating across 90+ reviews. Clients consistently praise our friendly atmosphere and quality results.",
  },
  {
    icon: Users,
    title: "Talented Expert Stylists",
    description:
      "Our stylists like Kendell, Chelsea, and Mea listen, give honest advice, and deliver stunning transformations.",
  },
  {
    icon: Store,
    title: "Boutique Experience",
    description:
      "More than just a salon - shop our curated boutique featuring stylish clothing and accessories.",
  },
];

export function WhyChooseUs() {
  return (
    <section id="about" className="py-24 bg-white">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            What Makes Us Special
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Salon 81 isn't just a place to get your hair done—it's an
            experience. We combine exceptional skill with genuine warmth and a
            commitment to making every client feel valued.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="text-center"
              >
                <div className="inline-flex items-center justify-center w-16 h-16 bg-pink-100 rounded-full mb-4">
                  <Icon className="w-8 h-8 text-pink-600" />
                </div>
                <h3 className="text-xl font-bold mb-3 text-gray-900">
                  {feature.title}
                </h3>
                <p className="text-gray-600 leading-relaxed">
                  {feature.description}
                </p>
              </motion.div>
            );
          })}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          viewport={{ once: true }}
          className="mt-16 bg-gradient-to-r from-pink-50 to-purple-50 rounded-2xl p-8 md:p-12 text-center"
        >
          <h3 className="text-3xl font-bold mb-4 text-gray-900">
            Why Clients Choose Salon 81
          </h3>
          <p className="text-lg text-gray-700 max-w-3xl mx-auto">
            Our clients don't just come for a service—they come back for the
            people, the consistency, and the confidence they leave with every
            single time. Experience the difference that skill, honesty, and a
            genuinely welcoming atmosphere can make.
          </p>
        </motion.div>
      </div>
    </section>
  );
}

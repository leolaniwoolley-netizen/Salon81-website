import { motion } from "motion/react";
import { ShoppingBag, Sparkles } from "lucide-react";
import { Button } from "./ui/button";

export function Boutique() {
  return (
    <section className="py-24 bg-white">
      <div className="container mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-12 items-center max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <div className="flex items-center gap-2 mb-4">
              <ShoppingBag className="w-8 h-8 text-pink-600" />
              <Sparkles className="w-6 h-6 text-purple-600" />
            </div>
            <h2 className="text-4xl md:text-5xl font-bold mb-6">
              More Than Just a Salon
            </h2>
            <p className="text-xl text-gray-600 mb-6 leading-relaxed">
              While you're here getting your hair done, don't forget to check out
              our in-salon boutique! We feature a curated collection of stylish
              clothing and accessories.
            </p>
            <p className="text-lg text-gray-600 mb-8">
              From trendy outfits to statement accessories, find pieces that
              complement your fresh new look. Shopping our boutique is the perfect
              way to complete your transformation!
            </p>
            <Button
              size="lg"
              className="bg-gradient-to-r from-pink-600 to-purple-600 hover:from-pink-700 hover:to-purple-700"
              onClick={() =>
                document
                  .getElementById("contact")
                  ?.scrollIntoView({ behavior: "smooth" })
              }
            >
              Book Your Visit
            </Button>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="relative"
          >
            <div className="relative rounded-2xl overflow-hidden shadow-2xl">
              <img
                src="https://images.unsplash.com/photo-1640660331726-33230b5ef5ad?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb25maWRlbnQlMjB3b21hbiUyMHBvcnRyYWl0fGVufDF8fHx8MTc3NDc1MTI2OXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
                alt="Confident woman"
                className="w-full h-[600px] object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-pink-900/30 to-transparent" />
            </div>
            <div className="absolute -bottom-6 -left-6 bg-white rounded-2xl p-6 shadow-xl max-w-xs">
              <p className="font-semibold text-lg text-gray-900 mb-2">
                Boutique Shopping Available
              </p>
              <p className="text-gray-600">
                Stylish clothing & accessories to complete your look
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
import { motion } from "motion/react";
import { Star, Quote } from "lucide-react";

const testimonials = [
  {
    text: "I always walk out happy with my service and everyone raves about my hair. The stylists really listen and know what they're doing!",
    author: "Sarah M.",
    rating: 5,
  },
  {
    text: "Great place with amazing people! Definitely recommend. The atmosphere is so welcoming and friendly, you feel like family.",
    author: "Jennifer L.",
    rating: 5,
  },
  {
    text: "The ladies there are always so friendly and professional. I've never been let down! Best salon in Powdersville.",
    author: "Amanda R.",
    rating: 5,
  },
  {
    text: "Love my new color! Chelsea absolutely nailed it. She listened to what I wanted and gave me honest feedback. Will be back!",
    author: "Michelle P.",
    rating: 5,
  },
  {
    text: "Kendell is amazing! She transformed my hair and I couldn't be happier. The whole team is so talented and kind.",
    author: "Emily T.",
    rating: 5,
  },
  {
    text: "Best salon experience I've had! The boutique is a fun bonus too. Love supporting a women-owned business.",
    author: "Lisa K.",
    rating: 5,
  },
];

export function Testimonials() {
  return (
    <section id="testimonials" className="py-24 bg-gradient-to-br from-pink-50 to-purple-50">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            What Our Clients Say
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Don't just take our word for it - see why our clients keep coming
            back and bringing their friends
          </p>
          <div className="flex items-center justify-center gap-2 mt-6">
            <div className="flex">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="w-6 h-6 fill-yellow-400 text-yellow-400" />
              ))}
            </div>
            <span className="text-lg font-semibold text-gray-700">
              4.7 Stars from 90+ Reviews
            </span>
          </div>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="bg-white rounded-2xl p-6 shadow-lg hover:shadow-xl transition-shadow relative"
            >
              <Quote className="absolute top-4 right-4 w-8 h-8 text-pink-200" />
              
              <div className="flex mb-4">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star
                    key={i}
                    className="w-5 h-5 fill-yellow-400 text-yellow-400"
                  />
                ))}
              </div>

              <p className="text-gray-700 mb-4 leading-relaxed">
                "{testimonial.text}"
              </p>

              <p className="font-semibold text-gray-900">
                — {testimonial.author}
              </p>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.5 }}
          viewport={{ once: true }}
          className="text-center mt-12"
        >
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            Join the hundreds of satisfied clients who trust Salon 81 for their
            beauty needs. Experience the difference today!
          </p>
        </motion.div>
      </div>
    </section>
  );
}

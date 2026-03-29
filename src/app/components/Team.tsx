import { motion } from "motion/react";
import { Scissors } from "lucide-react";

const teamMembers = [
  {
    name: "Kendell",
    specialty: "Color Specialist & Transformations",
    description:
      "Known for creating stunning color transformations and listening to exactly what clients want.",
  },
  {
    name: "Chelsea",
    specialty: "Precision Cuts & Natural Styles",
    description:
      "Expert in precision cuts and creating beautiful, natural everyday looks that clients love.",
  },
  {
    name: "Mea",
    specialty: "Styling & Special Occasions",
    description:
      "Specializes in special occasion styling and giving honest, expert advice you can trust.",
  },
];

export function Team() {
  return (
    <section id="team" className="py-24 bg-gray-50">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            Meet Our Talented Team
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Our stylists are more than just skilled professionals—they're
            passionate about making you look and feel amazing
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
          {teamMembers.map((member, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-shadow"
            >
              <div className="inline-flex items-center justify-center w-20 h-20 bg-gradient-to-br from-pink-500 to-purple-600 rounded-full mb-6">
                <Scissors className="w-10 h-10 text-white" />
              </div>
              <h3 className="text-2xl font-bold mb-2 text-gray-900">
                {member.name}
              </h3>
              <p className="text-pink-600 font-semibold mb-4">
                {member.specialty}
              </p>
              <p className="text-gray-600 leading-relaxed">
                {member.description}
              </p>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          viewport={{ once: true }}
          className="text-center mt-12"
        >
          <p className="text-lg text-gray-600">
            Every stylist at Salon 81 is committed to excellence and making sure
            you leave happy with your look
          </p>
        </motion.div>
      </div>
    </section>
  );
}

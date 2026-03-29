import { motion } from "motion/react";
import { MapPin, Phone, Clock, Navigation } from "lucide-react";
import { Button } from "./ui/button";

const hours = [
  { day: "Monday", time: "Closed" },
  { day: "Tuesday", time: "10:00 AM - 7:00 PM" },
  { day: "Wednesday", time: "10:00 AM - 7:00 PM" },
  { day: "Thursday", time: "10:00 AM - 7:00 PM" },
  { day: "Friday", time: "10:00 AM - 7:00 PM" },
  { day: "Saturday", time: "10:00 AM - 5:00 PM" },
  { day: "Sunday", time: "Closed" },
];

export function Contact() {
  return (
    <section id="contact" className="py-24 bg-gray-900 text-white">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            Visit Us Today
          </h2>
          <p className="text-xl text-gray-300 max-w-2xl mx-auto">
            Located in the heart of Powdersville, we're ready to help you look
            and feel your best
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12 max-w-6xl mx-auto">
          {/* Contact Information */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="space-y-8"
          >
            <div className="bg-gray-800 rounded-2xl p-8">
              <h3 className="text-2xl font-bold mb-6">Contact Information</h3>

              <div className="space-y-6">
                <div className="flex items-start gap-4">
                  <MapPin className="w-6 h-6 text-pink-400 flex-shrink-0 mt-1" />
                  <div>
                    <p className="font-semibold mb-1">Address</p>
                    <p className="text-gray-300">
                      11003 Anderson Rd Suite D
                      <br />
                      Powdersville, SC 29673
                    </p>
                    <p className="text-sm text-gray-400 mt-1">
                      (Located in Truist building)
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <Phone className="w-6 h-6 text-pink-400 flex-shrink-0 mt-1" />
                  <div>
                    <p className="font-semibold mb-1">Phone</p>
                    <a
                      href="tel:8645580942"
                      className="text-gray-300 hover:text-pink-400 transition-colors"
                    >
                      (864) 558-0942
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <Clock className="w-6 h-6 text-pink-400 flex-shrink-0 mt-1" />
                  <div>
                    <p className="font-semibold mb-3">Hours of Operation</p>
                    <div className="space-y-2">
                      {hours.map((schedule, index) => (
                        <div
                          key={index}
                          className="flex justify-between text-sm"
                        >
                          <span className="text-gray-400">{schedule.day}</span>
                          <span
                            className={
                              schedule.time === "Closed"
                                ? "text-gray-500"
                                : "text-gray-300"
                            }
                          >
                            {schedule.time}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              <div className="mt-8 pt-8 border-t border-gray-700 space-y-4">
                <Button
                  size="lg"
                  className="w-full bg-pink-600 hover:bg-pink-700"
                  onClick={() => (window.location.href = "tel:8645580942")}
                >
                  <Phone className="w-5 h-5 mr-2" />
                  Call to Book Appointment
                </Button>
                <Button
                  size="lg"
                  variant="outline"
                  className="w-full border-gray-600 hover:bg-gray-700"
                  onClick={() =>
                    window.open(
                      "https://www.google.com/maps/search/?api=1&query=11003+Anderson+Rd+Suite+D+Powdersville+SC+29673",
                      "_blank"
                    )
                  }
                >
                  <Navigation className="w-5 h-5 mr-2" />
                  Get Directions
                </Button>
              </div>
            </div>
          </motion.div>

          {/* Map */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="relative h-[600px] rounded-2xl overflow-hidden shadow-2xl"
          >
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3280.6661234567!2d-82.48!3d34.78!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMzTCsDQ2JzQ4LjAiTiA4MsKwMjgnNDguMCJX!5e0!3m2!1sen!2sus!4v1234567890"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Salon 81 Location"
            />
          </motion.div>
        </div>

        {/* Footer */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          viewport={{ once: true }}
          className="text-center mt-16 pt-8 border-t border-gray-800"
        >
          <p className="text-2xl font-bold mb-2 text-pink-400">Salon 81</p>
          <p className="text-gray-400">
            Women-Owned • Powdersville's Premier Beauty Destination
          </p>
          <p className="text-gray-500 mt-4">
            © 2026 Salon 81. All rights reserved.
          </p>
        </motion.div>
      </div>
    </section>
  );
}

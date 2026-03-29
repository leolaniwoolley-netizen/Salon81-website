import { useState, useEffect } from "react";
import { Phone } from "lucide-react";
import { Button } from "./ui/button";

export function Header() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    element?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-white/95 backdrop-blur-sm shadow-md py-4"
          : "bg-transparent py-6"
      }`}
    >
      <div className="container mx-auto px-4 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <h1 className="text-2xl font-bold text-pink-600">Salon 81</h1>
          <span className="text-sm text-gray-600">✨</span>
        </div>

        <nav className="hidden md:flex items-center gap-8">
          <button
            onClick={() => scrollToSection("services")}
            className="text-gray-700 hover:text-pink-600 transition-colors"
          >
            Services
          </button>
          <button
            onClick={() => scrollToSection("about")}
            className="text-gray-700 hover:text-pink-600 transition-colors"
          >
            About
          </button>
          <button
            onClick={() => scrollToSection("team")}
            className="text-gray-700 hover:text-pink-600 transition-colors"
          >
            Our Team
          </button>
          <button
            onClick={() => scrollToSection("testimonials")}
            className="text-gray-700 hover:text-pink-600 transition-colors"
          >
            Reviews
          </button>
          <button
            onClick={() => scrollToSection("contact")}
            className="text-gray-700 hover:text-pink-600 transition-colors"
          >
            Contact
          </button>
        </nav>

        <Button
          className="bg-pink-600 hover:bg-pink-700"
          onClick={() =>
            document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" })
          }
        >
          <Phone className="w-4 h-4 mr-2" />
          Book Now
        </Button>
      </div>
    </header>
  );
}
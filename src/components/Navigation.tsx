import { motion } from "framer-motion";

interface NavigationProps {
  activeSection: string;
  onNavigate: (section: string) => void;
}

const navItems = [
  { id: "home", label: "HOME" },
  { id: "about", label: "ABOUT THE CLUB" },
  { id: "events", label: "PREVIOUS EVENTS" },
  { id: "horcrux", label: "HORCRUX" },
];

export const Navigation = ({ activeSection, onNavigate }: NavigationProps) => {
  return (
    <motion.nav
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      className="fixed top-8 left-1/2 -translate-x-1/2 z-50 bg-secondary/50 backdrop-blur-lg rounded-full px-2 py-2 border border-border"
    >
      <ul className="flex gap-2">
        {navItems.map((item) => (
          <li key={item.id}>
            <button
              onClick={() => onNavigate(item.id)}
              className={`px-6 py-2 rounded-full text-sm font-medium transition-all duration-300 ${
                activeSection === item.id
                  ? "bg-primary text-primary-foreground"
                  : "text-muted-foreground hover:text-foreground hover:bg-muted"
              }`}
            >
              {item.label}
            </button>
          </li>
        ))}
      </ul>
    </motion.nav>
  );
};

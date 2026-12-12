import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { resume } from "./controls";
const links = [
  ["work", "Work"],
  ["activity", "Activity"],
  ["experience", "Stack"],
  ["contact", "Contact"],
];
export default function Navbar() {
  const [active, setActive] = useState("home");
  useEffect(() => {
    const update = () => {
      const current = ["home", ...links.map((l) => l[0])]
        .filter(
          (id) =>
            document.getElementById(id)?.getBoundingClientRect().top <=
            innerHeight * 0.44,
        )
        .pop();
      setActive(
        innerHeight + scrollY >= document.documentElement.scrollHeight - 3
          ? "contact"
          : current,
      );
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, []);
  return (
    <header>
      <nav>
        <a className="brand" aria-label="Nishal Pandit, home" href="#home">
          np<span>.</span>
        </a>
        <div className="links">
          {links.map(([id, label]) => (
            <a
              href={"#" + id}
              key={id}
              aria-current={active === id ? "location" : undefined}
            >
              {active === id && <motion.i layoutId="section" />}
              <span>{label}</span>
            </a>
          ))}
        </div>
        <div className="available">
          <b /> Available for 2026
        </div>
        <a className="resume" href={resume} download>
          Résumé ↓
        </a>
      </nav>
    </header>
  );
}

import { useState } from "react";
import { motion, useSpring, useReducedMotion } from "framer-motion";
import { portfolio2026 } from "../data/portfolio2026";
export const resume = import.meta.env.BASE_URL + "Nishal_Pandit_Resume.pdf";
export function Action({ href, children, onClick, secondary = false }) {
  const x = useSpring(0),
    y = useSpring(0),
    reduced = useReducedMotion();
  const Tag = href ? motion.a : motion.button;
  return (
    <Tag
      className={"action " + (secondary ? "secondary" : "")}
      href={href}
      onClick={onClick}
      style={{ x, y }}
      onPointerMove={(e) => {
        if (reduced || e.pointerType !== "mouse") return;
        const r = e.currentTarget.getBoundingClientRect();
        x.set((e.clientX - r.left - r.width / 2) * 0.09);
        y.set((e.clientY - r.top - r.height / 2) * 0.09);
      }}
      onPointerLeave={() => {
        x.set(0);
        y.set(0);
      }}
    >
      {children}
    </Tag>
  );
}
export function CopyEmail() {
  const email = portfolio2026.profile.socials
    .find((s) => s.label === "Email")
    .href.slice(7);
  const [notice, setNotice] = useState("");
  async function copy() {
    try {
      await navigator.clipboard.writeText(email);
      setNotice("Email copied");
    } catch {
      setNotice(email);
    }
  }
  return (
    <span className="copy">
      <Action secondary onClick={copy}>
        Copy Email ⧉
      </Action>
      <span
        className="toast"
        role="status"
        onAnimationEnd={() => setNotice("")}
      >
        {notice}
      </span>
    </span>
  );
}

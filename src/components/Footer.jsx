import React from "react";

export default function Footer({ lang }) {
  const text =
    lang === "zh"
      ? "联系：hongyw16@uci.edu · 方向：Growth & Content Analytics"
      : "Reach me: hongyw16@uci.edu · Focus: Growth & Content Analytics";

  return (
    <footer className="footer">
      <div className="container">{text}</div>
    </footer>
  );
}
import fs from "fs";

const path = "lib/caseStudies.js";
let content = fs.readFileSync(path, "utf8");

content = content.replace(/\r?\n\s*src: "https:\/\/images\.unsplash\.com[^"]+",/g, "");

content = content.replace(
  /(overlay: "[^"]+",)\r?\n(\s+\})/g,
  (match, overlay, closing) => {
    if (match.includes("variant:")) return match;

    const text = overlay.toLowerCase();
    let variant = "default";
    if (
      text.includes("sql") ||
      text.includes("select") ||
      text.includes("group") ||
      text.includes("index") ||
      text.includes("query") ||
      text.includes("table") ||
      text.includes("crud") ||
      text.includes("join")
    ) {
      variant = "sql";
    } else if (
      text.includes("python") ||
      text.includes("def") ||
      text.includes("for ·") ||
      text.includes("if ·") ||
      text.includes("list") ||
      text.includes("ndarray") ||
      text.includes("vector") ||
      text.includes("types")
    ) {
      variant = "python";
    } else if (
      text.includes("k →") ||
      text.includes("live data") ||
      text.includes("resilient")
    ) {
      variant = "javascript";
    } else if (
      text.includes("mystic") ||
      text.includes("inventory") ||
      text.includes("buy")
    ) {
      variant = "lua";
    } else if (text.includes("code")) {
      variant = "default";
    }

    return `${overlay}\r\n        variant: "${variant}",\r\n${closing}`;
  }
);

fs.writeFileSync(path, content);
const remaining = (content.match(/unsplash/g) || []).length;
console.log(`Updated caseStudies.js — ${remaining} unsplash refs remaining`);

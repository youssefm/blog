import type { RehypePlugin } from "@astrojs/markdown-remark";
import { h } from "hastscript";
import { visit } from "unist-util-visit";

const LANGUAGE_NAMES: Record<string, string> = {
  bash: "Shell",
  css: "CSS",
  html: "HTML",
  json: "JSON",
  plaintext: "Text",
  python: "Python",
  rust: "Rust",
  ts: "TypeScript",
};

/**
 * Adds a language name and a copy button above each code block. Must run after
 * rehype-pretty-code, which wraps every block in a figure.
 */
export function rehypeCodeHeader(): ReturnType<RehypePlugin> {
  return function (tree) {
    visit(tree, { type: "element", tagName: "figure" }, (figure) => {
      const pre = figure.children.find(
        (child) => child.type === "element" && child.tagName === "pre",
      );
      if (pre?.type !== "element") return;
      const language = String(pre.properties?.["data-language"]);
      figure.children.unshift(
        h("div", { class: "code-header" }, [
          h("span", LANGUAGE_NAMES[language] ?? language),
          h(
            "button",
            { type: "button", "data-copy-code": "", "aria-live": "polite" },
            "Copy",
          ),
        ]),
      );
    });
  };
}

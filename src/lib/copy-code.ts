const copyButtons =
  document.querySelectorAll<HTMLButtonElement>("[data-copy-code]");

for (const button of copyButtons) {
  let resetTimer: number | undefined;
  button.addEventListener("click", async () => {
    const code = button.closest("figure")?.querySelector("pre")?.textContent;
    if (!code) return;
    try {
      // Blank lines are rendered as a single space so that they keep their height.
      await navigator.clipboard.writeText(code.replace(/^ $/gm, ""));
      button.textContent = "Copied";
    } catch {
      button.textContent = "Copy failed";
    }
    window.clearTimeout(resetTimer);
    resetTimer = window.setTimeout(() => (button.textContent = "Copy"), 2000);
  });
}

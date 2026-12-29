export const COPY = async (DATA) => {
  try {
    await navigator.clipboard.writeText(DATA);
    TOASTVIEW("Copied to clipboard");
  } catch (err) {
    TOASTVIEW("Failed to copy:", err);
  }
};
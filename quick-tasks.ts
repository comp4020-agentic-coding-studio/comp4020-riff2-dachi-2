const COPY_LABEL = "Copy";
const COPIED_LABEL = "Copied";
const RESET_DELAY_MS = 1500;

// Clipboard API needs a secure context; execCommand is the fallback for
// anything older or served over plain http.
function copyWithFallback(text: string): boolean {
  const textarea = document.createElement("textarea");
  textarea.value = text;
  textarea.setAttribute("readonly", "");
  textarea.style.position = "fixed";
  textarea.style.opacity = "0";
  document.body.append(textarea);
  textarea.select();
  const copied = document.execCommand("copy");
  textarea.remove();
  return copied;
}

async function handleCopyClick(button: HTMLButtonElement): Promise<void> {
  const command = button.dataset.command;
  if (!command) return;

  let copied = true;
  try {
    await navigator.clipboard.writeText(command);
  } catch {
    copied = copyWithFallback(command);
  }
  if (!copied) return;

  button.textContent = COPIED_LABEL;
  button.classList.add("copied");
  window.setTimeout(() => {
    button.textContent = COPY_LABEL;
    button.classList.remove("copied");
  }, RESET_DELAY_MS);
}

for (const button of document.querySelectorAll<HTMLButtonElement>(".copy-button")) {
  button.addEventListener("click", () => {
    void handleCopyClick(button);
  });
}

// Keep the URL and the form selectable even without clipboard access.
document.querySelectorAll("[data-copy]").forEach(button => {
  const source = document.getElementById(button.dataset.copy);
  const status = button.nextElementSibling;
  if (!source) return;
  button.parentElement.hidden = false;
  button.addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText(source.textContent.trim());
      status.textContent = "コピーしました";
    } catch {
      const selection = window.getSelection();
      selection.selectAllChildren(source);
      status.textContent = "選択した内容を手動でコピーしてください";
    }
  });
});

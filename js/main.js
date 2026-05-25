// BPlaz Storefront — interactions

// Set footer year
document.getElementById("year").textContent = new Date().getFullYear();

// Simple add-to-cart feedback (placeholder)
document.querySelectorAll(".btn-outline").forEach((btn) => {
  btn.addEventListener("click", () => {
    const card = btn.closest(".product-card");
    const name = card?.querySelector("h3")?.textContent ?? "Item";
    const original = btn.textContent;
    btn.textContent = "Added ✓";
    btn.disabled = true;
    setTimeout(() => {
      btn.textContent = original;
      btn.disabled = false;
    }, 1200);
    console.log(`[cart] added: ${name}`);
  });
});

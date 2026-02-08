function updateStock(optId){
  const select = document.getElementById(optId);
  const stockDiv = document.getElementById("stock-" + optId);
  const selected = select.options[select.selectedIndex];
  const stock = selected.getAttribute("data-stock");
  stockDiv.innerText = "Stock: " + stock;
}

// Initialize stock for all dropdowns
["opt1","opt2","opt3","opt4","opt5","opt6"].forEach(id => {
  const select = document.getElementById(id);
  updateStock(id);
  select.addEventListener("change", () => updateStock(id));
});

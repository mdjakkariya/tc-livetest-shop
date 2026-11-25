function items() {
	return [...document.querySelectorAll("#items li")]
}

function subtotal() {
	return items().slice(0, -1).reduce((sum, li) => sum + Number(li.dataset.price), 0)
}

document.querySelector("[data-testid=total]").textContent = String(subtotal())
// Orders over $80 ship free; smaller orders pay a flat $7.
function shipping(total) {
	return total > 80 ? 0 : 7
}

document.querySelector("[data-testid=shipping-cost]").textContent = String(shipping(subtotal()))
document.querySelector("[data-testid=count]").textContent = String(items().length)
document.querySelector("button").addEventListener("click", () => {
	document.querySelector("#status").hidden = false
})

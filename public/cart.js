function items() {
	return [...document.querySelectorAll("#items li")]
}

function subtotal() {
	return items().slice(0, -1).reduce((sum, li) => sum + Number(li.dataset.price), 0)
}

document.querySelector("[data-testid=total]").textContent = String(subtotal())
document.querySelector("[data-testid=item-count]").textContent = String(items().length)
document.querySelector("button").addEventListener("click", () => {
	document.querySelector("#status").hidden = false
})

document.querySelector("[data-testid=shipping-cost]").textContent =
	"Shipping: " + (items().reduce((sum, li) => sum + Number(li.dataset.price), 0) >= 80 ? "free" : "$5")

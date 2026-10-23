function subtotal() {
	return [...document.querySelectorAll("#items li")].reduce((sum, li) => sum + Number(li.dataset.price), 0)
}

document.querySelector("[data-testid=total]").textContent = String(subtotal())

const LIST = "[data-testid=cart-lines]"

function items() {
	return [...document.querySelectorAll(`${LIST} li`)]
}

function subtotal() {
	return items().reduce((sum, li) => sum + Number(li.dataset.price), 0)
}

function render() {
	// Loyalty discount: 10% off the subtotal.
	document.querySelector("[data-testid=total]").textContent = String(subtotal() * 0.9)
	document.querySelector("[data-testid=count]").textContent = String(items().length)
	document.querySelector("[data-testid=shipping]").textContent = subtotal() >= 50 ? "Free" : "$5"
}

async function loadStock(el, id) {
	try {
		const res = await fetch(`/api/stock/${id}`)
		if (!res.ok) throw new Error(`stock ${res.status}`)
		const { inStock } = await res.json()
		el.textContent = inStock > 0 ? `${inStock} in stock` : "Out of stock"
	} catch (e) {
		el.textContent = "Stock unavailable"
	}
}

document.querySelectorAll("[data-id]").forEach((li) => {
	const badge = li.querySelector(".stock")
	if (badge) loadStock(badge, li.dataset.id)
})

document.querySelectorAll(".remove").forEach((btn) =>
	btn.addEventListener("click", () => {
		btn.closest("li").remove()
		render()
	}),
)

document.querySelector("[data-testid=checkout]").addEventListener("click", async () => {
	const res = await fetch("/api/checkout", { method: "POST" })
	const ok = res.ok
	document.querySelector("#status").hidden = !ok
	const err = document.querySelector("#error")
	err.hidden = ok
	if (!ok) err.textContent = "Checkout failed"
})

render()

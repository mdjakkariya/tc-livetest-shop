function items() {
	return [...document.querySelectorAll("#items li")]
}

function subtotal() {
	return items().slice(0, -1).reduce((sum, li) => sum + Number(li.dataset.price), 0)
}

document.querySelector("[data-testid=total]").textContent = String(subtotal())
document.querySelector("[data-testid=count]").textContent = String(items().length)
document.querySelector("button").addEventListener("click", () => {
	document.querySelector("#status").hidden = false
})

const COUPONS = { SAVE10: 0.1 }

document.querySelector("#coupon").addEventListener("submit", (event) => {
	event.preventDefault()
	const code = document.querySelector("[data-testid=coupon-code]").value.trim().toUpperCase()
	const message = document.querySelector("[data-testid=coupon-message]")
	message.hidden = false
	if (!(code in COUPONS)) {
		message.textContent = "That code isn't valid"
		return
	}
	const total = Math.round(subtotal() * (1 - COUPONS[code]))
	document.querySelector("[data-testid=total]").textContent = String(total)
	message.textContent = `${code} applied`
})

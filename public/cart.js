function items() {
	return [...document.querySelectorAll("#items li")]
}

function subtotal() {
	return items().reduce((sum, li) => sum + Number(li.dataset.price), 0)
}

const CODES = { SAVE10: 0.10 }
let appliedDiscount = 0

function renderTotal() {
	const base = subtotal()
	const discounted = Math.round(base * (1 - appliedDiscount))
	document.querySelector("[data-testid=total]").textContent = String(discounted)
}

document.querySelector("[data-testid=count]").textContent = String(items().length)
renderTotal()

const input = document.getElementById("discount-input")
const applyBtn = document.getElementById("apply-btn")
const msg = document.getElementById("discount-msg")

input.addEventListener("input", () => {
	applyBtn.disabled = input.value.trim() === ""
})

applyBtn.addEventListener("click", () => {
	const code = input.value.trim().toUpperCase()
	if (CODES[code] !== undefined) {
		appliedDiscount = CODES[code]
		msg.textContent = code + " applied"
	} else {
		appliedDiscount = 0
		msg.textContent = "Code not valid"
	}
	renderTotal()
})

document.getElementById("checkout-btn").addEventListener("click", () => {
	document.querySelector("#status").hidden = false
})

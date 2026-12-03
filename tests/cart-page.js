// Page helpers shared by the cart specs.
const cartList = (page) => page.getByTestId("cart-lines")
const cartLine = (page, name) => cartList(page).locator("li", { hasText: name })

module.exports = { cartList, cartLine }

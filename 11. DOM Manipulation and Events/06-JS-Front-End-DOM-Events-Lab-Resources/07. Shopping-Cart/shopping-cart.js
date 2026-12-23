document.addEventListener("DOMContentLoaded", solve);

function solve() {
    const textArea = document.querySelector("textarea");
    const buttonsAdd = document.querySelectorAll(".add-product");
    const buttonCheckOut = document.querySelector(".checkout");
    const allProducts = new Set();
    let totalPrice = 0;

    for (let button of buttonsAdd) {
        button.addEventListener("click", addProductHandler);
    }

    buttonCheckOut.addEventListener("click", checkOut);

    function addProductHandler(e) {
        const product = e.currentTarget.closest(".product");
        const name = product.querySelector(".product-title").textContent;
        const price = Number(
            product.querySelector(".product-line-price").textContent,
        );
        allProducts.add(name);
        totalPrice += price;

        textArea.textContent += `Added ${name} for ${price.toFixed(2)} to the cart.\n`;
    }

    function checkOut(e) {
        const finalProducts = Array.from(allProducts);
        textArea.textContent += `You bought ${finalProducts.join(", ")} for ${totalPrice.toFixed(2)}.`;

        for (let button of buttonsAdd) {
            button.disabled = true;
        }

		buttonCheckOut.disabled = true
    }
}

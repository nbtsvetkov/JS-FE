function attachGradientEvents() {
    const gradientDivEl = document.getElementById("gradient");
    const resultDivEl = document.getElementById("result");

    gradientDivEl.addEventListener("mousemove", handleMouseMove);

	function handleMouseMove(e) {
		const cursorDistanceFromLeft = e.offsetX;
		const gradientDivElWidth = e.target.clientWidth;

		const percentage = Math.floor(cursorDistanceFromLeft / gradientDivElWidth * 100)

		resultDivEl.textContent = `${percentage}%`
	}
}

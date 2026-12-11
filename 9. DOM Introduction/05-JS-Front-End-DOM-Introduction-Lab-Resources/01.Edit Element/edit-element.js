function editElement(el, match, replacer) {
    let originalText = el.textContent
	let updatedText = originalText.replaceAll(match, replacer)

	el.textContent = updatedText

}
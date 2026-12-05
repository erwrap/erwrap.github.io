function wait(ms) {
  return new Promise(resolve => setTimeout(resolve, ms));
}

async function type(id, text, speed) {
	// console.log("calling type");
	for (i = 0; i < text.length; i++) {
		await wait(100);
		document.getElementById(id).innerHTML += text.charAt(i);
	}
}

function addCharToElement(id, text, index) {

}

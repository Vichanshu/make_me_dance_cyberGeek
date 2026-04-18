const konamiCode = [
	"ArrowUp",
	"ArrowUp",
	"ArrowDown",
	"ArrowDown",
	"ArrowLeft",
	"ArrowRight",
	"ArrowLeft",
	"ArrowRight",
	"b",
	"a"
];

const flagValue = "geek{k0h_nah_m3}";

const messageEl = document.getElementById("message");
const secretEl = document.getElementById("secret");
const dancerEl = document.getElementById("dancer");

let currentIndex = 0;
let danceTimeoutId = null;
let tapTimeoutId = null;

function tapMove() {
	dancerEl.classList.remove("tap");
	void dancerEl.offsetWidth;
	dancerEl.classList.add("tap");

	if (tapTimeoutId) {
		clearTimeout(tapTimeoutId);
	}

	tapTimeoutId = setTimeout(() => {
		dancerEl.classList.remove("tap");
	}, 160);
}

function triggerDance() {
	dancerEl.classList.add("dancing");
	secretEl.textContent = flagValue;
	secretEl.classList.remove("hidden");
	messageEl.textContent = "Signal accepted.";

	if (danceTimeoutId) {
		clearTimeout(danceTimeoutId);
	}

	danceTimeoutId = setTimeout(() => {
		dancerEl.classList.remove("dancing");
		messageEl.textContent = "System idle.";
	}, 6000);
}

function resetProgress(msg) {
	currentIndex = 0;
	if (msg) {
		messageEl.textContent = msg;
	}
}

window.addEventListener("keydown", (event) => {
	const key = event.key.length === 1 ? event.key.toLowerCase() : event.key;
	const expected = konamiCode[currentIndex];
	tapMove();

	if (key === expected) {
		currentIndex += 1;

		if (currentIndex === konamiCode.length) {
			triggerDance();
			currentIndex = 0;
		} else {
			messageEl.textContent = "...";
		}
		return;
	}

	if (key === konamiCode[0]) {
		currentIndex = 1;
		messageEl.textContent = "...";
		return;
	}

	resetProgress("System idle.");
});

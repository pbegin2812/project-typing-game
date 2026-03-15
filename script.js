const wordsBank = {
	easy: [
		"chat",
		"chien",
		"pain",
		"lait",
		"eau",
		"sucre",
		"table",
		"chaise",
		"porte",
		"mur",
		"main",
		"pied",
		"tête",
		"nez",
		"yeux",
		"bras",
		"jambe",
		"dos",
		"ami",
		"amie",
		"père",
		"mère",
		"frère",
		"sœur",
		"jour",
		"nuit",
		"matin",
		"soir",
		"hier",
		"demain",
		"ici",
		"là",
		"oui",
		"non",
		"bien",
		"mal",
		"vite",
		"lent",
		"haut",
		"bas",
		"gros",
		"petit",
		"beau",
		"laid",
		"vrai",
		"faux",
		"bon",
		"mauvais",
		"chaud",
		"froid",
		"plein",
		"vide",
		"dur",
		"mou",
		"clair",
		"sombre",
		"neuf",
		"vieux",
	],
	medium: [
		"maison",
		"voiture",
		"ordinateur",
		"clavier",
		"écran",
		"téléphone",
		"fenêtre",
		"cuisine",
		"salon",
		"chambre",
		"bureau",
		"travail",
		"école",
		"collège",
		"université",
		"professeur",
		"élève",
		"étudiant",
		"exercice",
		"question",
		"réponse",
		"solution",
		"problème",
		"histoire",
		"géographie",
		"science",
		"nature",
		"animal",
		"plante",
		"montagne",
		"rivière",
		"océan",
		"forêt",
		"prairie",
		"désert",
		"nuage",
		"pluie",
		"orage",
		"vent",
		"soleil",
		"étoile",
		"planète",
		"galaxie",
		"univers",
		"énergie",
		"force",
		"vitesse",
		"distance",
		"volume",
		"surface",
		"température",
		"pression",
		"matière",
		"atome",
		"molécule",
		"réaction",
		"expérience",
		"analyse",
		"mesure",
		"calcul",
	],
	hard: [
		"administration",
		"organisationnelle",
		"responsabilité",
		"professionnel",
		"développement",
		"implémentation",
		"international",
		"communication",
		"interprétation",
		"collaboration",
		"coordination",
		"expérimentale",
		"documentation",
		"classification",
		"transformation",
		"optimisation",
		"configuration",
		"synchronisation",
		"visualisation",
		"représentation",
		"identification",
		"authentification",
		"autorisation",
		"infrastructure",
		"architecture",
		"algorithmique",
		"programmation",
		"compilation",
		"interopérabilité",
		"compatibilité",
		"virtualisation",
		"automatisation",
		"orchestration",
		"distribution",
		"sauvegarde",
		"restauration",
		"supervision",
		"monitoring",
		"performance",
		"scalabilité",
		"résilience",
		"tolérance",
		"redondance",
		"migration",
		"intégration",
		"déploiement",
		"validation",
		"vérification",
		"évaluation",
		"amélioration",
		"innovation",
		"technologique",
		"scientifique",
		"méthodologie",
		"statistique",
		"probabilité",
		"modélisation",
		"simulation",
		"corrélation",
		"causalité",
	],
};

let currentLevel = "easy";
let timer = 60;
let interval = null;
let wordsList = [];
let currentWordIndex = 0;
let correctWords = 0;
let totalCharsTyped = 0;
let correctCharsTyped = 0;
let totalWordsTyped = 0;

const setupScreen = document.getElementById("setup-screen");
const gameScreen = document.getElementById("game-screen");
const resultScreen = document.getElementById("result-screen");
const wordInput = document.getElementById("word-input");
const wordDisplay = document.getElementById("word-display");
const highScoreDisplay = document.getElementById("high-score");

highScoreDisplay.textContent = localStorage.getItem("highScore") || 0;

document.querySelectorAll(".btn-diff").forEach((btn) => {
	btn.onclick = () => {
		document
			.querySelectorAll(".btn-diff")
			.forEach((b) => b.classList.remove("active"));
		btn.classList.add("active");
		currentLevel = btn.dataset.level;
	};
});

document.getElementById("start-btn").onclick = startTest;
document.getElementById("retry-btn").onclick = () => location.reload();

function startTest() {
	setupScreen.classList.remove("active");
	gameScreen.classList.add("active");

	timer = 60;
	correctWords = 0;
	totalWordsTyped = 0;
	totalCharsTyped = 0;
	correctCharsTyped = 0;
	currentWordIndex = 0;

	wordsList = [];
	const pool = wordsBank[currentLevel];
	for (let i = 0; i < 80; i++) {
		wordsList.push(pool[Math.floor(Math.random() * pool.length)]);
	}

	renderWord();
	wordInput.value = "";
	wordInput.focus();

	interval = setInterval(updateTimer, 1000);
}

function renderWord() {
	wordDisplay.textContent = wordsList[currentWordIndex];
}

function updateTimer() {
	timer--;
	document.getElementById("timer").textContent = timer;
	if (timer <= 0) endTest();
}

wordInput.oninput = (e) => {
	const val = wordInput.value;
	const target = wordsList[currentWordIndex];

	if (val.endsWith(" ")) {
		const inputWord = val.trim();
		totalWordsTyped++;

		if (inputWord === target) {
			correctWords++;
			wordDisplay.classList.add("correct");
		} else {
			wordDisplay.classList.add("wrong");
		}

		calculateAccuracy(inputWord, target);

		currentWordIndex++;
		if (currentWordIndex >= wordsList.length) {
			const pool = wordsBank[currentLevel];
			wordsList.push(pool[Math.floor(Math.random() * pool.length)]);
		}

		wordInput.value = "";
		renderWord();
		updateLiveStats();
		setTimeout(() => {
			wordDisplay.classList.remove("correct", "wrong");
		}, 500);
	}
};

function calculateAccuracy(input, target) {
	const length = Math.max(input.length, target.length);
	totalCharsTyped += length + 1;

	let localCorrect = 0;
	for (let i = 0; i < input.length; i++) {
		if (i < target.length && input[i] === target[i]) {
			localCorrect++;
		}
	}
	if (input === target) localCorrect++;

	correctCharsTyped += localCorrect;
}

function updateLiveStats() {
	const accuracy =
		totalCharsTyped > 0
			? Math.round((correctCharsTyped / totalCharsTyped) * 100)
			: 0;
	document.getElementById("current-wpm").textContent = totalWordsTyped;
	document.getElementById("current-accuracy").textContent = accuracy;
}

function endTest() {
	clearInterval(interval);
	gameScreen.classList.remove("active");
	resultScreen.classList.add("active");

	const accuracy =
		totalCharsTyped > 0
			? Math.round((correctCharsTyped / totalCharsTyped) * 100)
			: 0;

	document.getElementById("final-wpm").textContent = totalWordsTyped;
	document.getElementById("final-accuracy").textContent = accuracy;
	document.querySelector(".correct-count").textContent = correctWords;
	document.querySelector(".wrong-count").textContent =
		totalWordsTyped - correctWords;

	const best = localStorage.getItem("highScore") || 0;
	if (totalWordsTyped > best) {
		localStorage.setItem("highScore", totalWordsTyped);
	}

	confetti({
		particleCount: 100,
		spread: 70,
		origin: { y: 0.6 },
	});
}

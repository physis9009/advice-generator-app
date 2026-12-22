const URL = "https://api.adviceslip.com/advice";
const idElement = document.querySelector("main > h1 > span");
const adviceElement = document.querySelector("main > p");
const dice = document.querySelector("main > div");

const initId = "...", initAdvice = "Getting advice, please wait a few seconds...";

async function getAdvice(url) {
    try {
        render(initId, initAdvice);
        const response = await fetch(url);
        const result = await response.json();
        const id = result.slip.id;
        const advice = result.slip.advice;
        render(id, advice);
    } catch (error) {
        console.error(error.message);
    }
}

function render(id, advice) {
    idElement.textContent = id;
    adviceElement.textContent = `${advice}`;
}

dice.addEventListener('click', () => {
    getAdvice(URL);
});

getAdvice(URL);
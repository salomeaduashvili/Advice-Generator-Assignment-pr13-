const dice = document.getElementById("dice");
const adviceNum = document.querySelector("p");
const adviceText = document.querySelector("h1");

dice.addEventListener("click", () => {
  fetchAdvice();
});

async function fetchAdvice() {
  try {
    let response = await fetch("https://api.adviceslip.com/advice", {
      cache: "no-cache",
    });
    if (!response.ok) {
      throw new Error("Request failed");
    }
    const data = await response.json();
    const answer = data.slip;
    const adviceId = answer.id;
    const advice = answer.advice;
    adviceNum.textContent = `ADVICE #${adviceId}`;
    adviceText.textContent = `${advice}`;
  } catch (error) {
    adviceNum.textContent = "ADVICE #";
    adviceText.textContent = "Advice Request Failed: Try again!";
  }
}

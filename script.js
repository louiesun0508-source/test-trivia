async function loadTrivia() {
  try {
    const response = await fetch("today.json", { cache: "no-store" });
    if (!response.ok){ // debug, if it does not fetch
        throw new Error("Request failed: " + response.status); 
    }
    const [trivia] = await response.json();
    document.querySelector("#question").textContent = trivia.question;
    document.querySelector("#answer").textContent = "Answer: " + trivia.answer;
  } catch (error) {
    document.querySelector("#question").textContent = "Could not load today's trivia.";
    console.error(error); //debug for what error
  }
}
loadTrivia();
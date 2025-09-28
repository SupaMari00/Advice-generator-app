function generateAdvice() {
fetch('https://api.adviceslip.com/advice')
    .then(response => response.json())
    .then(data => {
    const adviceId = data.slip.id;
    const adviceText = data.slip.advice;

    document.querySelector('h1').textContent = `ADVICE #${adviceId}`;
    document.querySelector('p').textContent = `"${adviceText}"`;
})
.catch(error => {
    console.error('Error fetching advice:', error);
    document.querySelector('p').textContent = "Sorry, could not fetch advice at this time.";
    document.querySelector('h1').textContent = "ADVICE #--";
});
}

generateAdvice();
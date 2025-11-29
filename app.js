const nameInput = document.getElementById("nameInput");
const helloing = document.getElementById("helloing");

nameInput.addEventListener('input', () => {
    helloing.textContent = `Привет, ${nameInput.value}!` || "Привет, незнакомец!";
})


const colors = ["red", "pink", "blue", "yellow", "purple", "green"];
document.getElementById("changeColor").addEventListener('click', () => {
    const randomColor = colors[Math.floor(Math.random()*colors.length)];
    document.body.style.backgroundColor = randomColor;
})

const info = document.getElementById("info");
const clearInfo = document.getElementById("clearInfo");
document.getElementById("clearInfo").addEventListener('click', () => {
    if (info.style.display === 'none') {
    info.style.display = 'block';
    clearInfo.textContent = "Скрыть информацию";
    } else {
        info.style.display = 'none';
        clearInfo.textContent = "Показать информацию";
    }
})
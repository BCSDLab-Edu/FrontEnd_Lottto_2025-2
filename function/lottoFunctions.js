export function generateNumbers(){
	const numbersSet = new Set();
  while (numbersSet.size < 7) {
    numbersSet.add(Math.floor(Math.random() * 45) + 1);
  }
  return Array.from(numbersSet);
}

export function renderLottoNumbers(container, numbersArray){
	const numColor = ["yellow", "blue", "red", "gray", "green", "purple", "orange"];
  container.innerHTML = "";

  numbersArray.forEach((num, index) => {
    const circle = document.createElement("div");
    circle.classList.add("circle");
    circle.id = numColor[index];
    circle.innerText = num;
    container.appendChild(circle);

    if (index === 6) {
      const star = document.createElement("img");
      star.src = "star.png";
      star.classList.add("star");
      circle.style.position = "relative";
      circle.appendChild(star);
    }
  });
}
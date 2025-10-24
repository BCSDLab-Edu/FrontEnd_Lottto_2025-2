const createNum = document.getElementById("create_num");
const mainContainer = document.querySelector(".main");
const input = document.querySelector(".input");
const value = document.getElementById("price_value");
const errorMessage = document.getElementById("error");
const purchase = document.querySelector(".purchase_button");
const modal = document.querySelector(".modal");
const closeBtn = document.querySelector(".close_button");

let lottoArray = null;
let purchaseLottoContainer = null;
let resultContainer = null;
let checkResult = null;
let checkResultContainer = null;
let isResultCreated = false;
let resetBtn = null;
let correct1 = 0;
let correct3 = 0;
let correct4 = 0;
let correct5 = 0;
let correctBonus = 0;
let correctAll = 0;

function generateNumbers(){
	const numbersSet = new Set();
  while (numbersSet.size < 7) {
    numbersSet.add(Math.floor(Math.random() * 45) + 1);
  }
  return Array.from(numbersSet);
}

function renderLottoNumbers(container, numbersArray){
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


createNum.addEventListener("click", function() {
	if(!isResultCreated){
		const resultContainer = document.createElement("div");
		resultContainer.classList.add("number_result");
		mainContainer.appendChild(resultContainer);

		const numberResult = document.createElement("p");
		numberResult.id = "text";
		numberResult.style.fontSize = "20px";
		numberResult.style.marginTop = "20px";
		numberResult.innerText = "당첨결과 확인";
		resultContainer.appendChild(numberResult);

		const weekNum = document.createElement("p");
		weekNum.classList.add("week_num");
		weekNum.innerText = "이번 주 당첨 번호:";
		resultContainer.appendChild(weekNum);
		
		
		const numContainer = document.createElement("div");
		numContainer.classList.add("number");
		resultContainer.appendChild(numContainer);
		
		lottoArray = generateNumbers();
		renderLottoNumbers(numContainer, lottoArray);
		
		purchaseLottoContainer = document.createElement("div");
		purchaseLottoContainer.classList.add("purchased_lottos");
		resultContainer.appendChild(purchaseLottoContainer);

		isResultCreated = true;
	}
	
});

input.addEventListener("input", function(e){
	const inputValue = e.target.value.trim();
	const quantity = parseInt(inputValue);
	if(isNaN(quantity) || quantity < 0){
		errorMessage.textContent = "유효한 값이 아닙니다.";
	}else{
		errorMessage.textContent = "";
		value.innerText = inputValue*1000 + "원";
	}
})

purchase.addEventListener("click",()=>{
	const inputValue = input.value.trim();
	const quantity = parseInt(inputValue);
	if(isNaN(quantity)){
		alert("수량을 입력해 주세요.");
		input.value=null;
		return;
	}else if(quantity<=0){
		alert("유효한 숫자를 입력해 주세요.");
		input.value=null;
		return;
	}
	if(!isResultCreated){
		alert("당첨 번호 생성 후 구매를 진행해 주세요.");
		return;
	}
	
	if(quantity>0){
		const purchaseTitle = document.createElement("p");
		purchaseTitle.classList.add("week_num");
		purchaseTitle.textContent = "내가 구매한 번호:"
		purchaseLottoContainer.appendChild(purchaseTitle);

		for(let i=0; i<quantity; i++){
			let numberArray;
			let compareNum = 0;
			let compareBonus = 0;

			numberArray = generateNumbers();
			let lottoDiv = document.createElement("div");
			lottoDiv.classList.add("number");
			renderLottoNumbers(lottoDiv, numberArray);

			for(let j=0;j<6;j++){
				if(lottoArray[j]===numberArray[j]){
					compareNum ++;
				}
			}
			if(lottoArray[6]===numberArray[6]){
				compareBonus++;
			}
			
			if(compareNum === 3){
				correct3 ++;
			}else if(compareNum === 4){
				correct4 ++;
			}else if(compareNum === 5){
				correct5 ++;
			}else if(compareNum === 5 && compareBonus === 1){
				correctBonus ++;
			}else if(compareNum === 6){
				correctAll ++;
			}
			purchaseLottoContainer.appendChild(lottoDiv);
		}
		
		checkResultContainer = document.createElement("div");
		checkResultContainer.classList.add("check_container");
		purchaseLottoContainer.appendChild(checkResultContainer);
		checkResult = document.createElement("button");
		checkResult.classList.add("check_result");
		checkResult.textContent = "결과 확인하기";
		checkResultContainer.appendChild(checkResult);
		resetBtn = document.createElement("button");
		resetBtn.classList.add("reset_btn");
		resetBtn.textContent = "초기화";
		checkResultContainer.appendChild(resetBtn);

		resetBtn.addEventListener('click',()=>{
			location.reload();
		})

		checkResult.addEventListener('click',()=>{
			modal.showModal();
			let num3 = document.getElementById('number_3');
			num3.innerText = correct3 + '개';
			let num4 = document.getElementById('number_4');
			num4.innerText = correct4 + '개';
			let num5 = document.getElementById('number_5');
			num5.innerText = correct5 + '개';
			let numBonus = document.getElementById('number_bonus');
			numBonus.innerText = correctBonus + '개';
			let numAll = document.getElementById('number_all');
			numAll.innerText = correctAll + '개';
			let finalWinnings = document.getElementById('how_much');
			let howMuchWinnings = (correct3*5000) + (correct4*50000) + (correct5*150000) + (correctBonus * 15000000) + (correctAll*200000000);
			finalWinnings.innerText = "당신의 당첨금은 총 " + howMuchWinnings + "원 입니다."
		})
		
	}
});

closeBtn.addEventListener('click',()=>{
	modal.close();
})



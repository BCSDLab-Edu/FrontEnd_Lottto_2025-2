import {createNum, mainContainer} from '../element/elements.js';
import {generateNumbers, renderLottoNumbers} from '../function/lottoFunctions.js';

export let lottoArray = null;
export let purchaseLottoContainer = null;
export let isResultCreated = false;

export function createHandler(){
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
}

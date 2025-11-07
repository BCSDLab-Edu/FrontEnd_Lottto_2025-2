import {purchase, input, errorMessage, value, modal, closeBtn} from '../element/elements.js';
import {generateNumbers, renderLottoNumbers} from '../function/lottoFunctions.js';
import {lottoArray, isResultCreated, purchaseLottoContainer} from '../handlers/createHandler.js';

export function purchaseHandler(){
  console.log("purchaseHandler loaded");
  let correct3 = 0;
  let correct4 = 0;
  let correct5 = 0;
  let correctBonus = 0;
  let correctAll = 0;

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
      
      const checkResultContainer = document.createElement("div");
      checkResultContainer.classList.add("check_container");
      purchaseLottoContainer.appendChild(checkResultContainer);

      const checkResult = document.createElement("button");
      checkResult.classList.add("check_result");
      checkResult.textContent = "결과 확인하기";
      checkResultContainer.appendChild(checkResult);

      const resetBtn = document.createElement("button");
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

  }

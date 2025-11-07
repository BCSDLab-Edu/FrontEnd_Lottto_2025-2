import {input, errorMessage, value} from '../element/elements.js';

export function inputHandler(){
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
}

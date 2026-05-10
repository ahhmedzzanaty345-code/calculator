// calculator.js



const display = document.getElementById('display');

function appeendToDisplay(input) {
    display.value += input; 

}
function clearDisplay() {
    display.value = '';


}
function calculateResult(){
   try {
       display.value = eval(display.value);
   } catch (error) {
       display.value = 'Error';
   }
}

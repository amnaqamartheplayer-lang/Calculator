function showNumber(val) {
    var display = document.getElementById(`display`);

    display.value += val

}
function clearDisplay(){
   display.value = ''
}

function calculate(){
    try {
       display.value = eval(display.value)
        
    } catch (error) {
        display.value = "Error"
        
    }
}
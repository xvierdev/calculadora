document.addEventListener('click', function(e) {
    if(e.target.tagName === 'BUTTON') {
        const buttonValue = e.target.innerText;
        const resultInput = document.getElementById('result');

        if(buttonValue === 'AC') {
            resultInput.value = '';
        } else if(buttonValue === '=') {
            try {
                resultInput.value = eval(resultInput.value);
            } catch (error) {
                resultInput.value = 'Error';
            }
        }
        else if(buttonValue === 'CE') {
            resultInput.value = resultInput.value.slice(0, -1);
        }
         else {
            resultInput.value += buttonValue;
        }
    }
});
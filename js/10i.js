let calculation = JSON.parse(localStorage.getItem('calculation')) || '';
const labelElement = document.querySelector('.input-label');
labelElement.textContent = calculation;

function addToString(input) {
    if(!input) {
        return;
    }

    if (input === 'Clear') {
        localStorage.removeItem('calculation');
        return calculation = '';
    }
    if(!isNaN(input) || input === '.') {
        calculation += input;
        localStorage.setItem('calculation', JSON.stringify(calculation));
        return calculation
    } else {
        if(input === '=') {
            localStorage.removeItem('calculation');
            return eval(calculation);
        }
        calculation += ` ${input} `;
        localStorage.setItem('calculation', JSON.stringify(calculation));
        return calculation
    }

}
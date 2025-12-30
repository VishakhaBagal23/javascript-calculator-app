var screen1 = document.querySelector('.container .screen');
var buttons = document.querySelectorAll('.container .button-container button');

buttons.forEach((btn) => {
    btn.addEventListener('click', () => {
        if (btn.innerHTML === 'C') {
            screen1.innerHTML = '0';
            return;
        }
        if (btn.innerHTML === '=') {
            let result = eval(screen1.innerHTML);
            result = Number.isInteger(result) ? result : result.toFixed(4);

            screen1.innerHTML = result;
            return;
        }
        if (screen1.innerHTML === '0') {
            screen1.innerHTML = btn.innerHTML;
            return;
        }
        let text = screen1.innerHTML + btn.innerHTML;

        if (text.includes(".")) {
            let parts = text.split(".");
            if (parts[1].length > 4) return;  
        }
        screen1.innerHTML = text;
    });
});

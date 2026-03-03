
let input = prompt("Сколько квадратов создать?");


if (isNaN(input) || input === "" || input === null) {
    alert("Данные не корректны, введите цифры");
} else {
    let count = +input; 

    if (count <= 0) {
        alert("Введите больше 0");
    } else {

        if (count > 15) {
            count = 15;
        }

 
        for (let i = 0; i < count; i++) {
            const block = document.createElement('div');
            
            block.id = 'block'; 
            
            block.style.width = '150px';
            block.style.height = '150px';
            block.style.margin = '10px';
            block.style.display = 'inline-block';
            
            const randomColor = '#' + Math.floor(Math.random()*16777215).toString(16);
            block.style.backgroundColor = randomColor;

            document.body.appendChild(block);
        }
    }
}

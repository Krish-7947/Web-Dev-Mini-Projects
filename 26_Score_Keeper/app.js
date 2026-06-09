const button1 = document.querySelector('#One')
const button2 = document.querySelector('#Two')
const button3 = document.querySelector('#Three')

const player1score = document.querySelector('#player1score')
const player2score = document.querySelector('#player2score')

let winning_score = parseInt(document.querySelector('select').value)

document.querySelector('select').addEventListener('change', function () {
    winning_score = parseInt(this.value)
    button1.disabled = false;
    button2.disabled = false;
    player1score.innerText = '0'
    player2score.innerText = '0'
    player1score.style.color = 'black';
    player2score.style.color = 'black';
})

button1.addEventListener('click', function () {
    let score = parseInt(player1score.innerText)
    score++
    player1score.innerText = score
    if (score === winning_score) {
        player1score.style.color = 'green'
        player2score.style.color = 'red'
        button1.disabled = true;
        button2.disabled = true;
    }
})

button2.addEventListener('click', function () {
    let score = parseInt(player2score.innerText)
    score++
    player2score.innerText = score
    if (score === winning_score) {
        player2score.style.color = 'green'
        player1score.style.color = 'red'
        button1.disabled = true;
        button2.disabled = true;
    }
})

button3.addEventListener('click', function () {
    button1.disabled = false;
    button2.disabled = false;
    player1score.innerText = '0'
    player2score.innerText = '0'
    player1score.style.color = 'black';
    player2score.style.color = 'black';
})
// Fungsi untuk tombol Lanjut di awal
function startProject() {
    document.getElementById('intro-container').classList.add('hidden');
    document.getElementById('letter-container').classList.remove('hidden');
}

function openLetter() {
    document.getElementById('letter-container').classList.add('hidden');
    document.getElementById('valentine-card').classList.remove('hidden');
}

function moveNoButton() {
    const noBtn = document.getElementById('no-btn');
    noBtn.style.position = 'fixed';
    const screenWidth = window.innerWidth;
    const screenHeight = window.innerHeight;
    const btnWidth = noBtn.offsetWidth;
    const btnHeight = noBtn.offsetHeight;
    const randomX = Math.floor(Math.random() * (screenWidth - btnWidth - 20)) + 10;
    const randomY = Math.floor(Math.random() * (screenHeight - btnHeight - 20)) + 10;
    noBtn.style.left = randomX + 'px';
    noBtn.style.top = randomY + 'px';
}

function sayYes() {
    const question = document.getElementById('question');
    const subQuestion = document.getElementById('sub-question');
    const catGif = document.getElementById('cat-gif');
    const loadingLove = document.getElementById('loading-love');
    const btnGroup = document.querySelector('.btn-group');
    const finalMessage = document.getElementById('final-message');

    btnGroup.classList.add('hidden');
    subQuestion.classList.add('hidden');

    question.innerText = "Tunggu sebentar ya...";
    catGif.classList.add('hidden');
    loadingLove.classList.remove('hidden');

    setTimeout(() => {
        loadingLove.classList.add('hidden');
        catGif.classList.remove('hidden');
        
        question.innerText = "We Who Don't Want to Be Strangers ❤️";
        catGif.src = "https://i.pinimg.com/originals/9c/c3/59/9cc359123cb3ec2568b6c2a0cefa0e83.gif"; 
        finalMessage.classList.remove('hidden');
    }, 3000); 
}
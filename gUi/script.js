const questions = [
    {
        question: "Quem foi o artilheiro do São Paulo na conquista da Libertadores de 2005?",
        options: ["Amoroso", "Rogério Ceni", "Luizão", "Grafite"],
        correct: 1 // Rogério Ceni foi o artilheiro do time com 5 gols (ao lado de Luizão)
    },
    {
        question: "Qual era o adversário do São Paulo na semifinal do Mundial de Clubes de 2005?",
        options: ["Al-Ittihad", "Jeonbuk Motors", "Al-Ahly", "Saprissa"],
        correct: 0 
    },
    {
        question: "Quantos gols Rogério Ceni marcou em sua carreira profissional (oficiais)?",
        options: ["128", "131", "132", "129"],
        correct: 1 // 131 gols é a contagem oficial da FIFA/IFFHS
    },
    {
        question: "Quem detém o recorde de jogador que mais vezes foi campeão pelo SPFC (12 títulos)?",
        options: ["Rogério Ceni", "Raí", "Ronaldão", "Teodoro"],
        correct: 0 
    },
    {
        question: "Na final da Libertadores de 1992, quem marcou o gol do SPFC no tempo normal (ida ou volta)?",
        options: ["Müller", "Raí", "Palhinha", "Elivélton"],
        correct: 1 // Raí marcou de pênalti no jogo de volta no Morumbi
    },
    {
        question: "Qual jogador era conhecido como 'O Diamante Negro' e brilhou no SPFC nos anos 40?",
        options: ["Arthur Friedenreich", "Bauer", "Leônidas da Silva", "Canhoteiro"],
        correct: 2 
    },
    {
        question: "Qual foi o placar da final do Mundial Interclubes de 1992 contra o Barcelona?",
        options: ["1 x 0", "2 x 0", "2 x 1", "3 x 2"],
        correct: 2 
    },
    {
        question: "Em qual dessas edições do Brasileirão o SPFC NÃO foi campeão?",
        options: ["1977", "1986", "1991", "1992"],
        correct: 3 // Em 1992 o foco era a Libertadores; o SPFC não venceu o Brasileiro nesse ano
    },
    {
        question: "Quem deu a assistência para o gol de Mineiro na final do Mundial de 2005?",
        options: ["Aloísio Chulapa", "Amoroso", "Danilo", "Cicinho"],
        correct: 0 // O famoso passe de trivela do Aloísio
    },
    {
        question: "Quem foi o técnico campeão paulista com o SPFC em 2021, quebrando o jejum de títulos?",
        options: ["Fernando Diniz", "Hernán Crespo", "Rogério Ceni", "Dorival Júnior"],
        correct: 1 
    }
];

let currentIdx = 0;
let score = 0;
let startTime;
let timer;
const TIME_LIMIT = 10;

function initQuiz() {
    startTime = new Date();
    loadQuestion();
}

function loadQuestion() {
    clearInterval(timer);
    const q = questions[currentIdx];
    
    document.getElementById("progress-text").innerText = `${currentIdx + 1}/${questions.length}`;
    document.getElementById("question-text").innerText = q.question;
    document.getElementById("next-btn").classList.add("hidden");
    document.getElementById("feedback-msg").innerText = "";
    document.getElementById("progress-bar").style.width = `${((currentIdx + 1) / questions.length) * 100}%`;

    const container = document.getElementById("options-container");
    container.innerHTML = "";

    q.options.forEach((opt, i) => {
        const btn = document.createElement("button");
        btn.className = "option-btn";
        btn.innerHTML = `${opt} <i class="fas fa-circle-notch fa-xs" style="opacity:0.2"></i>`;
        btn.onclick = () => handleSelect(i, btn);
        container.appendChild(btn);
    });

    startTimer();
}

function startTimer() {
    let left = TIME_LIMIT;
    const box = document.getElementById("timer-box");
    const span = document.getElementById("seconds");
    
    span.innerText = left;
    box.style.background = "#f1f2f6";
    box.style.color = "#555";

    timer = setInterval(() => {
        left--;
        span.innerText = left;
        if(left <= 3) {
            box.style.background = "#ffebee";
            box.style.color = "#e20000";
        }
        if(left <= 0) {
            clearInterval(timer);
            handleSelect(-1, null);
        }
    }, 1000);
}

function handleSelect(idx, btn) {
    clearInterval(timer);
    const correct = questions[currentIdx].correct;
    const btns = document.querySelectorAll(".option-btn");
    
    btns.forEach(b => b.disabled = true);

    if(idx === correct) {
        btn.classList.add("correct");
        btn.innerHTML = `${questions[currentIdx].options[idx]} <i class="fas fa-check-circle"></i>`;
        score++;
        showFeedback("🏆 Golaço!", "#27ae60");
    } else {
        if(btn) {
            btn.classList.add("wrong");
            btn.innerHTML = `${questions[currentIdx].options[idx]} <i class="fas fa-times-circle"></i>`;
            document.querySelector(".quiz-card").classList.add("shake");
            setTimeout(() => document.querySelector(".quiz-card").classList.remove("shake"), 300);
        }
        btns[correct].classList.add("correct");
        showFeedback(idx === -1 ? "⏰ Tempo esgotado!" : "❌ Na trave!", "#ff4757");
    }
    
    document.getElementById("next-btn").classList.remove("hidden");
}

function showFeedback(txt, color) {
    const f = document.getElementById("feedback-msg");
    f.innerText = txt;
    f.style.color = color;
}

document.getElementById("next-btn").onclick = () => {
    currentIdx++;
    if(currentIdx < questions.length) loadQuestion();
    else showFinalResult();
};

function showFinalResult() {
    const totalTime = Math.floor((new Date() - startTime) / 1000);
    const body = document.getElementById("quiz-body");
    document.getElementById("header-quiz")?.remove();
    document.querySelector("header").innerHTML = `<h2 style="margin:0">Fim de Jogo</h2>`;

    body.innerHTML = `
        <div style="text-align:center">
            <div style="font-size: 5rem; font-weight: 900; color: var(--spfc-red)">${score}/${questions.length}</div>
            <p style="font-weight:700; color:#555">Tempo Total: ${totalTime}s</p>
            <p style="margin-top:15px; font-size:1.1rem">${score >= 7 ? "És um Soberano! 🏆" : "Podes melhorar, Tricolor! ⚽"}</p>
        </div>
    `;
    const btn = document.getElementById("next-btn");
    btn.innerHTML = '<i class="fas fa-redo"></i> Jogar Novamente';
    btn.onclick = () => location.reload();
}

initQuiz();
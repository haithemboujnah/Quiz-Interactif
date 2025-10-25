const quizData = [
    {
        question: "Que signifie l'acronyme HTML ?",
        options: [
            "Hyper Text Markup Language",
            "High Tech Modern Language",
            "Hyper Transfer Markup Language",
            "Home Tool Markup Language"
        ],
        correctAnswer: 0,
        explanation: "HTML signifie Hyper Text Markup Language. C'est le langage standard utilisé pour créer des pages web."
    },
    {
        question: "Quelle propriété CSS est utilisée pour changer la couleur du texte ?",
        options: [
            "text-color",
            "font-color",
            "color",
            "text-style"
        ],
        correctAnswer: 2,
        explanation: "La propriété 'color' en CSS est utilisée pour définir la couleur du texte."
    },
    {
        question: "Quel mot-clé est utilisé pour déclarer une variable en JavaScript ?",
        options: [
            "var",
            "let",
            "const",
            "Toutes ces réponses"
        ],
        correctAnswer: 3,
        explanation: "En JavaScript moderne, on peut utiliser 'var', 'let' ou 'const' pour déclarer des variables, chacun avec ses spécificités."
    },
    {
        question: "Quelle balise HTML est utilisée pour créer un lien ?",
        options: [
            "<link>",
            "<a>",
            "<href>",
            "<url>"
        ],
        correctAnswer: 1,
        explanation: "La balise <a> (anchor) est utilisée pour créer des liens hypertextes en HTML."
    },
    {
        question: "Qu'est-ce que le responsive design ?",
        options: [
            "Un design qui répond aux clics de l'utilisateur",
            "Un design qui s'adapte à différentes tailles d'écran",
            "Un design avec des animations rapides",
            "Un design qui utilise des couleurs vives"
        ],
        correctAnswer: 1,
        explanation: "Le responsive design permet aux sites web de s'adapter automatiquement à différentes tailles d'écran (mobile, tablette, desktop)."
    },
    {
        question: "Quelle méthode JavaScript permet d'ajouter un élément à la fin d'un tableau ?",
        options: [
            "push()",
            "pop()",
            "shift()",
            "unshift()"
        ],
        correctAnswer: 0,
        explanation: "La méthode push() ajoute un ou plusieurs éléments à la fin d'un tableau et retourne la nouvelle longueur du tableau."
    },
    {
        question: "Quelle propriété CSS utilise-t-on pour arrondir les coins d'un élément ?",
        options: [
            "border-round",
            "corner-radius",
            "border-radius",
            "round-corner"
        ],
        correctAnswer: 2,
        explanation: "La propriété border-radius permet d'arrondir les coins d'un élément en CSS."
    },
    {
        question: "Qu'est-ce qu'une API RESTful ?",
        options: [
            "Une API qui nécessite beaucoup de repos",
            "Une API qui suit les principes REST",
            "Une API uniquement pour les applications mobiles",
            "Une API qui utilise uniquement des requêtes GET"
        ],
        correctAnswer: 1,
        explanation: "Une API RESTful suit les principes REST (Representational State Transfer) pour créer des services web évolutifs."
    },
    {
        question: "Quelle est la différence entre '==' et '===' en JavaScript ?",
        options: [
            "Il n'y a pas de différence",
            "'==' compare les valeurs, '===' compare les valeurs et les types",
            "'===' est plus rapide que '=='",
            "'==' est une nouvelle version de '==='"
        ],
        correctAnswer: 1,
        explanation: "'==' effectue une conversion de type avant la comparaison, tandis que '===' compare à la fois la valeur et le type sans conversion."
    },
    {
        question: "Quel sélecteur CSS cible un élément avec l'id 'header' ?",
        options: [
            ".header",
            "#header",
            "*header",
            "&header"
        ],
        correctAnswer: 1,
        explanation: "Le sélecteur '#' est utilisé pour cibler un élément par son id en CSS."
    },
    {
        question: "Qu'est-ce que le hoisting en JavaScript ?",
        options: [
            "Une technique pour optimiser les images",
            "Le soulèvement des déclarations de variables et fonctions",
            "Une méthode pour charger des scripts rapidement",
            "Un pattern de design"
        ],
        correctAnswer: 1,
        explanation: "Le hoisting est le comportement de JavaScript qui remonte les déclarations de variables et fonctions en haut de leur scope."
    },
    {
        question: "Quelle balise HTML est utilisée pour inclure du JavaScript ?",
        options: [
            "<javascript>",
            "<js>",
            "<script>",
            "<code>"
        ],
        correctAnswer: 2,
        explanation: "La balise <script> est utilisée pour inclure ou écrire du code JavaScript dans une page HTML."
    },
    {
        question: "Quelle unité CSS est relative à la taille de police de l'élément racine ?",
        options: [
            "em",
            "rem",
            "px",
            "%"
        ],
        correctAnswer: 1,
        explanation: "L'unité 'rem' (root em) est relative à la taille de police de l'élément racine (généralement l'élément html)."
    },
    {
        question: "Qu'est-ce que le DOM ?",
        options: [
            "Document Object Model - représentation objet du document HTML",
            "Design Object Method - méthode de design web",
            "Digital Output Management - gestion de sortie numérique",
            "Data Object Memory - mémoire d'objet de données"
        ],
        correctAnswer: 0,
        explanation: "Le DOM (Document Object Model) est une interface de programmation qui représente la structure d'un document HTML/XML sous forme d'objets."
    },
    {
        question: "Quelle méthode JavaScript utilise-t-on pour sélectionner un élément par son id ?",
        options: [
            "document.querySelector()",
            "document.getElementById()",
            "document.getElementByClass()",
            "document.findElement()"
        ],
        correctAnswer: 1,
        explanation: "La méthode document.getElementById() retourne l'élément qui possède l'id spécifié."
    },
    {
        question: "Quelle propriété CSS utilise-t-on pour créer un espace entre la bordure et le contenu ?",
        options: [
            "margin",
            "padding",
            "spacing",
            "gap"
        ],
        correctAnswer: 1,
        explanation: "La propriété padding crée un espace entre le contenu d'un élément et sa bordure."
    },
    {
        question: "Qu'est-ce qu'une closure en JavaScript ?",
        options: [
            "Une fonction qui a accès à son scope parent même après l'exécution",
            "Une méthode pour fermer une fenêtre",
            "Un type de variable globale",
            "Une erreur de syntaxe"
        ],
        correctAnswer: 0,
        explanation: "Une closure est une fonction qui 'se souvient' de son environnement lexical même lorsqu'elle est exécutée en dehors de celui-ci."
    },
    {
        question: "Quelle balise HTML est utilisée pour créer une liste non ordonnée ?",
        options: [
            "<ol>",
            "<ul>",
            "<li>",
            "<list>"
        ],
        correctAnswer: 1,
        explanation: "La balise <ul> est utilisée pour créer une liste non ordonnée (à puces)."
    },
    {
        question: "Quelle méthode JavaScript permet de transformer un objet en chaîne JSON ?",
        options: [
            "JSON.parse()",
            "JSON.stringify()",
            "JSON.encode()",
            "JSON.to string()"
        ],
        correctAnswer: 1,
        explanation: "JSON.stringify() convertit un objet JavaScript en chaîne JSON."
    },
    {
        question: "Qu'est-ce que le box-model en CSS ?",
        options: [
            "Un modèle pour créer des boîtes décoratives",
            "La représentation d'un élément comme content, padding, border et margin",
            "Une méthode pour aligner des éléments",
            "Un système de grille"
        ],
        correctAnswer: 1,
        explanation: "Le box-model représente chaque élément HTML comme une boîte avec content, padding, border et margin."
    }
];

let currentQuestionIndex = 0;
let userAnswers = [];
let score = 0;
let selectedQuestions = [];
let totalTime = 900; 

let timer;
let timeLeft;

const homeScreen = document.getElementById('home-screen');
const quizScreen = document.getElementById('quiz-screen');
const resultsScreen = document.getElementById('results-screen');
const startBtn = document.getElementById('start-btn');
const prevBtn = document.getElementById('prev-btn');
const nextBtn = document.getElementById('next-btn');
const restartBtn = document.getElementById('restart-btn');
const homeBtn = document.getElementById('home-btn');
const questionText = document.getElementById('question-text');
const optionsContainer = document.getElementById('options-container');
const currentQuestionSpan = document.getElementById('current-question');
const totalQuestionsSpan = document.getElementById('total-questions');
const progressBar = document.getElementById('progress-bar');
const finalScore = document.getElementById('final-score');
const scorePercentage = document.getElementById('score-percentage');
const scoreMessage = document.getElementById('score-message');
const feedbackContainer = document.getElementById('feedback-container');
const scoreCircle = document.querySelector('.score-circle');
const timerElement = document.getElementById('timer');
const timerMinutes = document.getElementById('timer-minutes');
const timerSeconds = document.getElementById('timer-seconds');
const resultsDescription = document.getElementById('results-description');

const difficultySettings = {
    '10': { time: 300, label: 'Débutant (10 questions - 5 minutes)' },
    '15': { time: 600, label: 'Intermédiaire (15 questions - 10 minutes)' },
    '20': { time: 900, label: 'Expert (20 questions - 15 minutes)' }
};

function initQuiz() {
    startBtn.addEventListener('click', startQuiz);
    prevBtn.addEventListener('click', showPreviousQuestion);
    nextBtn.addEventListener('click', showNextQuestion);
    restartBtn.addEventListener('click', restartQuiz);
    homeBtn.addEventListener('click', goToHome);
    
    document.addEventListener('keydown', handleKeyboardNavigation);
    
    initDifficultyOptions();
}

function initDifficultyOptions() {
    const difficultyOptions = document.querySelectorAll('.difficulty-option');
    difficultyOptions.forEach(option => {
        option.addEventListener('click', () => {
            difficultyOptions.forEach(opt => opt.classList.remove('selected'));
            option.classList.add('selected');
        });
    });
}

function getSelectedDifficulty() {
    const selectedOption = document.querySelector('.difficulty-option.selected');
    return selectedOption.getAttribute('data-difficulty');
}

function selectQuestions(difficulty) {
    const questionCount = parseInt(difficulty);
    const shuffled = [...quizData].sort(() => 0.5 - Math.random());
    return shuffled.slice(0, questionCount);
}

function startQuiz() {
    const difficulty = getSelectedDifficulty();
    selectedQuestions = selectQuestions(difficulty);
    totalTime = difficultySettings[difficulty].time;
    
    userAnswers = Array(selectedQuestions.length).fill(null);
    currentQuestionIndex = 0;
    
    totalQuestionsSpan.textContent = selectedQuestions.length;
    updateTimerDisplay();
    
    hideScreen(homeScreen);
    showScreen(quizScreen);
    showQuestion(currentQuestionIndex);
    startTimer();
}

function showQuestion(index) {
    const question = selectedQuestions[index];
    questionText.textContent = question.question;
    currentQuestionSpan.textContent = index + 1;
    
    optionsContainer.innerHTML = '';
    
    question.options.forEach((option, i) => {
        const optionElement = document.createElement('button');
        optionElement.className = 'option';
        optionElement.textContent = option;
        optionElement.setAttribute('data-index', i);
        optionElement.setAttribute('tabindex', '0');
        
        if (userAnswers[index] !== null) {
            if (i === question.correctAnswer) {
                optionElement.classList.add('correct');
            } else if (i === userAnswers[index] && i !== question.correctAnswer) {
                optionElement.classList.add('incorrect');
            }
        }
        
        if (userAnswers[index] === i) {
            optionElement.classList.add('selected');
        }
        
        optionElement.addEventListener('click', () => selectOption(i));
        optionsContainer.appendChild(optionElement);
    });
    
    updateNavigationButtons();
}

function selectOption(optionIndex) {
    userAnswers[currentQuestionIndex] = optionIndex;
    
    const options = document.querySelectorAll('.option');
    const currentQuestion = selectedQuestions[currentQuestionIndex];
    
    options.forEach((option, i) => {
        option.classList.remove('selected', 'correct', 'incorrect');
        
        if (i === optionIndex) {
            option.classList.add('selected');
        }
        
        if (i === currentQuestion.correctAnswer) {
            option.classList.add('correct');
        } else if (i === optionIndex && i !== currentQuestion.correctAnswer) {
            option.classList.add('incorrect');
        }
    });
    
    updateNavigationButtons();
}

function updateNavigationButtons() {
    prevBtn.disabled = currentQuestionIndex === 0;
    
    if (currentQuestionIndex === selectedQuestions.length - 1) {
        nextBtn.textContent = 'Voir les résultats';
    } else {
        nextBtn.textContent = 'Suivant';
    }
    
    updateProgressBar();
}

function updateProgressBar() {
    const progress = ((currentQuestionIndex + 1) / selectedQuestions.length) * 100;
    progressBar.style.width = `${progress}%`;
}

function showPreviousQuestion() {
    if (currentQuestionIndex > 0) {
        currentQuestionIndex--;
        showQuestion(currentQuestionIndex);
    }
}

function showNextQuestion() {
    if (currentQuestionIndex < selectedQuestions.length - 1) {
        currentQuestionIndex++;
        showQuestion(currentQuestionIndex);
    } else {
        calculateScore();
        showResults();
    }
}

function startTimer() {
    timeLeft = totalTime;
    updateTimerDisplay();
    
    timer = setInterval(() => {
        timeLeft--;
        updateTimerDisplay();
        
        if (timeLeft <= 0) {
            endQuizTimeUp();
        }
        
        timerElement.classList.remove('warning', 'danger');
        if (timeLeft <= 60) { 
            timerElement.classList.add('danger');
        } else if (timeLeft <= 180) { 
            timerElement.classList.add('warning');
        }
    }, 1000);
}

function updateTimerDisplay() {
    const minutes = Math.floor(timeLeft / 60);
    const seconds = timeLeft % 60;
    
    timerMinutes.textContent = minutes.toString().padStart(2, '0');
    timerSeconds.textContent = seconds.toString().padStart(2, '0');
}

function stopTimer() {
    if (timer) {
        clearInterval(timer);
        timer = null;
    }
}

function endQuizTimeUp() {
    stopTimer();
    calculateScore();
    
    const overlay = document.createElement('div');
    overlay.className = 'time-up-overlay';
    overlay.innerHTML = `
        <div class="time-up-message">
            <h2>⏰ Temps écoulé !</h2>
            <p>Le temps imparti pour le quiz est terminé.</p>
            <div class="time-up-score">${score}/${selectedQuestions.length}</div>
            <p>Voici vos résultats :</p>
            <button id="show-results-btn" class="restart-btn">Voir les résultats</button>
        </div>
    `;
    
    document.body.appendChild(overlay);
    
    document.getElementById('show-results-btn').addEventListener('click', () => {
        overlay.remove();
        showResults();
    });
}

function calculateScore() {
    score = 0;
    userAnswers.forEach((answer, index) => {
        if (answer === selectedQuestions[index].correctAnswer) {
            score++;
        }
    });
}

function showResults() {
    stopTimer();
    hideScreen(quizScreen);
    showScreen(resultsScreen);
    
    const difficulty = getSelectedDifficulty();
    resultsDescription.textContent = difficultySettings[difficulty].label;
    
    finalScore.textContent = `${score}/${selectedQuestions.length}`;
    const percentage = Math.round((score / selectedQuestions.length) * 100);
    scorePercentage.textContent = `${percentage}%`;
    
    scoreCircle.style.background = `conic-gradient(var(--primary-color) ${percentage}%, #e2e8f0 ${percentage}%)`;
    
    if (score === selectedQuestions.length) {
        scoreMessage.textContent = "🎉 Excellent ! Score parfait !";
        scoreMessage.style.color = "var(--success-color)";
    } else if (score >= selectedQuestions.length * 0.8) {
        scoreMessage.textContent = "👏 Très bon score ! Excellente performance.";
        scoreMessage.style.color = "var(--success-color)";
    } else if (score >= selectedQuestions.length * 0.6) {
        scoreMessage.textContent = "💪 Bon score ! Vous avez de bonnes connaissances.";
        scoreMessage.style.color = "var(--primary-color)";
    } else if (score >= selectedQuestions.length * 0.4) {
        scoreMessage.textContent = "📚 Score correct. Continuez à pratiquer !";
        scoreMessage.style.color = "var(--warning-color)";
    } else {
        scoreMessage.textContent = "🌟 Ne vous découragez pas ! La pratique fait le maître.";
        scoreMessage.style.color = "var(--error-color)";
    }
    
    generateFeedback();
}

function generateFeedback() {
    feedbackContainer.innerHTML = '<h3>Détail de vos réponses :</h3>';
    
    selectedQuestions.forEach((question, index) => {
        const feedbackItem = document.createElement('div');
        feedbackItem.className = 'feedback-item';
        
        const questionElement = document.createElement('div');
        questionElement.className = 'feedback-question';
        questionElement.textContent = `${index + 1}. ${question.question}`;
        
        const userAnswerElement = document.createElement('div');
        const isCorrect = userAnswers[index] === question.correctAnswer;
        const userAnswer = userAnswers[index];
        
        if (userAnswer !== null) {
            userAnswerElement.innerHTML = `
                <div class="feedback-answer">
                    <span class="${isCorrect ? 'correct-icon' : 'incorrect-icon'}">
                        ${isCorrect ? '✓' : '✗'}
                    </span>
                    <div>
                        <strong>Votre réponse :</strong> ${question.options[userAnswer]}
                        ${!isCorrect ? `
                            <div style="margin-top: 5px;">
                                <strong>Bonne réponse :</strong> ${question.options[question.correctAnswer]}
                            </div>
                        ` : ''}
                    </div>
                </div>
            `;
        } else {
            userAnswerElement.innerHTML = `
                <div class="feedback-answer">
                    <span class="incorrect-icon">✗</span>
                    <div>
                        <strong>Vous n'avez pas répondu à cette question.</strong>
                        <div style="margin-top: 5px;">
                            <strong>Bonne réponse :</strong> ${question.options[question.correctAnswer]}
                        </div>
                    </div>
                </div>
            `;
        }
        
        const explanationElement = document.createElement('div');
        explanationElement.className = 'feedback-explanation';
        explanationElement.textContent = question.explanation;
        
        feedbackItem.appendChild(questionElement);
        feedbackItem.appendChild(userAnswerElement);
        feedbackItem.appendChild(explanationElement);
        feedbackContainer.appendChild(feedbackItem);
    });
}

function restartQuiz() {
    stopTimer();
    const difficulty = getSelectedDifficulty();
    selectedQuestions = selectQuestions(difficulty);
    userAnswers = Array(selectedQuestions.length).fill(null);
    currentQuestionIndex = 0;
    score = 0;
    
    hideScreen(resultsScreen);
    showScreen(quizScreen);
    totalQuestionsSpan.textContent = selectedQuestions.length;
    showQuestion(currentQuestionIndex);
    startTimer();
}

function goToHome() {
    stopTimer();
    currentQuestionIndex = 0;
    userAnswers = [];
    selectedQuestions = [];
    score = 0;
    
    hideScreen(resultsScreen);
    showScreen(homeScreen);
}

function showScreen(screen) {
    document.querySelectorAll('.screen').forEach(s => s.classList.remove('active'));
    screen.classList.add('active');
    screen.classList.add('fade-in');
}

function hideScreen(screen) {
    screen.classList.remove('active');
}

function handleKeyboardNavigation(event) {
    if (!quizScreen.classList.contains('active')) return;
    
    switch(event.key) {
        case 'ArrowLeft':
            if (!prevBtn.disabled) showPreviousQuestion();
            break;
        case 'ArrowRight':
        case 'Enter':
            if (!nextBtn.disabled) showNextQuestion();
            break;
        case '1':
        case '2':
        case '3':
        case '4':
            const optionIndex = parseInt(event.key) - 1;
            if (optionIndex >= 0 && optionIndex < 4) {
                selectOption(optionIndex);
            }
            break;
    }
}

document.addEventListener('DOMContentLoaded', initQuiz);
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
    },
        {
        question: "HTML est un langage de programmation.",
        options: ["Vrai", "Faux"],
        correctAnswer: 1,
        type: "truefalse",
        explanation: "Faux. HTML est un langage de balisage (Markup Language) utilisé pour structurer le contenu des pages web."
    },
    {
        question: "CSS permet d'ajouter de l'interactivité aux pages web.",
        options: ["Vrai", "Faux"],
        correctAnswer: 1,
        type: "truefalse",
        explanation: "Faux. CSS sert à styliser et mettre en forme les pages web. C'est JavaScript qui ajoute l'interactivité."
    },
    {
        question: "JavaScript peut s'exécuter côté serveur avec Node.js.",
        options: ["Vrai", "Faux"],
        correctAnswer: 0,
        type: "truefalse",
        explanation: "Vrai. Node.js permet d'exécuter JavaScript côté serveur, pas seulement dans le navigateur."
    },
    {
        question: "Les variables déclarées avec 'const' ne peuvent jamais être modifiées.",
        options: ["Vrai", "Faux"],
        correctAnswer: 1,
        type: "truefalse",
        explanation: "Faux. Les variables 'const' ne peuvent pas être réassignées, mais les objets et tableaux peuvent être modifiés."
    },
    {
        question: "Le responsive design utilise uniquement des media queries.",
        options: ["Vrai", "Faux"],
        correctAnswer: 1,
        type: "truefalse",
        explanation: "Faux. Le responsive design utilise aussi les unités flexibles (%, rem, em), les grilles CSS, et les images responsives."
    },
    {
        question: "TypeScript est un sur-ensemble de JavaScript.",
        options: ["Vrai", "Faux"],
        correctAnswer: 0,
        type: "truefalse",
        explanation: "Vrai. TypeScript étend JavaScript en ajoutant le typage statique et d'autres fonctionnalités."
    },
    {
        question: "React est un framework JavaScript.",
        options: ["Vrai", "Faux"],
        correctAnswer: 1,
        type: "truefalse",
        explanation: "Faux. React est une bibliothèque JavaScript, pas un framework complet comme Angular."
    },
    {
        question: "Les Promises en JavaScript sont toujours asynchrones.",
        options: ["Vrai", "Faux"],
        correctAnswer: 0,
        type: "truefalse",
        explanation: "Vrai. Les Promises représentent des opérations asynchrones et sont toujours traitées de manière asynchrone."
    },
    {
        question: "HTTP et HTTPS utilisent le même protocole de communication.",
        options: ["Vrai", "Faux"],
        correctAnswer: 1,
        type: "truefalse",
        explanation: "Faux. HTTPS est la version sécurisée de HTTP, utilisant SSL/TLS pour chiffrer les données."
    },
    {
        question: "Les cookies peuvent stocker jusqu'à 5 Mo de données.",
        options: ["Vrai", "Faux"],
        correctAnswer: 1,
        type: "truefalse",
        explanation: "Faux. Les cookies sont limités à environ 4 Ko par domaine. Pour plus de stockage, on utilise localStorage ou sessionStorage."
    },
    {
        question: "Python peut être utilisé pour le développement web backend.",
        options: ["Vrai", "Faux"],
        correctAnswer: 0,
        type: "truefalse",
        explanation: "Vrai. Python est couramment utilisé pour le backend avec des frameworks comme Django ou Flask."
    },
    {
        question: "Git et GitHub sont la même chose.",
        options: ["Vrai", "Faux"],
        correctAnswer: 1,
        type: "truefalse",
        explanation: "Faux. Git est un système de contrôle de version, tandis que GitHub est une plateforme d'hébergement de repositories Git."
    },
    {
        question: "Les Web Components sont natifs au navigateur.",
        options: ["Vrai", "Faux"],
        correctAnswer: 0,
        type: "truefalse",
        explanation: "Vrai. Les Web Components sont une suite de technologies natives (Custom Elements, Shadow DOM, HTML Templates) pour créer des composants réutilisables."
    },
    {
        question: "JSON signifie JavaScript Object Notation.",
        options: ["Vrai", "Faux"],
        correctAnswer: 0,
        type: "truefalse",
        explanation: "Vrai. JSON est un format léger d'échange de données dérivé de la notation des objets JavaScript."
    },
    {
        question: "CSS Grid et Flexbox sont mutuellement exclusifs.",
        options: ["Vrai", "Faux"],
        correctAnswer: 1,
        type: "truefalse",
        explanation: "Faux. On peut utiliser CSS Grid pour la disposition générale de la page et Flexbox pour l'alignement des composants internes."
    },
    {
        question: "Les Progressive Web Apps (PWA) peuvent fonctionner hors-ligne.",
        options: ["Vrai", "Faux"],
        correctAnswer: 0,
        type: "truefalse",
        explanation: "Vrai. Les PWA utilisent les Service Workers pour mettre en cache les ressources et fonctionner sans connexion internet."
    },
    {
        question: "MySQL est une base de données NoSQL.",
        options: ["Vrai", "Faux"],
        correctAnswer: 1,
        type: "truefalse",
        explanation: "Faux. MySQL est une base de données relationnelle (SQL), pas une base NoSQL."
    },
    {
        question: "L'accessibilité web (a11y) est uniquement importante pour les personnes handicapées.",
        options: ["Vrai", "Faux"],
        correctAnswer: 1,
        type: "truefalse",
        explanation: "Faux. L'accessibilité bénéficie à tous les utilisateurs, y compris ceux avec des connexions lentes, des appareils anciens, ou des situations temporaires."
    },
    {
        question: "Les fonctions fléchées (arrow functions) en JavaScript ont leur propre 'this'.",
        options: ["Vrai", "Faux"],
        correctAnswer: 1,
        type: "truefalse",
        explanation: "Faux. Les fonctions fléchées n'ont pas leur propre 'this', elles héritent du 'this' du contexte parent."
    },
    {
        question: "WebAssembly permet d'exécuter du code compilé dans le navigateur.",
        options: ["Vrai", "Faux"],
        correctAnswer: 0,
        type: "truefalse",
        explanation: "Vrai. WebAssembly est un format binaire qui permet d'exécuter du code compilé (C++, Rust, etc.) dans le navigateur à haute performance."
    }
];

class QuizManager {
    constructor() {
        this.currentQuestionIndex = 0;
        this.userAnswers = [];
        this.score = 0;
        this.timeBonus = 0;
        this.totalScore = 0;
        this.selectedQuestions = [];
        this.timePerQuestion = 30;
        this.questionTimer = null;
        this.timeLeft = 0;
        this.showAnswers = false;
        this.questionTimes = [];
        this.startTime = null;
        this.answerSelected = false;
        
        this.homeScreen = document.getElementById('home-screen');
        this.quizScreen = document.getElementById('quiz-screen');
        this.resultsScreen = document.getElementById('results-screen');
        this.startBtn = document.getElementById('start-btn');
        this.prevBtn = document.getElementById('prev-btn');
        this.nextBtn = document.getElementById('next-btn');
        this.restartBtn = document.getElementById('restart-btn');
        this.homeBtn = document.getElementById('home-btn');
        this.questionText = document.getElementById('question-text');
        this.optionsContainer = document.getElementById('options-container');
        this.currentQuestionSpan = document.getElementById('current-question');
        this.totalQuestionsSpan = document.getElementById('total-questions');
        this.progressBar = document.getElementById('progress-bar');
        this.finalScore = document.getElementById('final-score');
        this.scorePercentage = document.getElementById('score-percentage');
        this.scoreMessage = document.getElementById('score-message');
        this.feedbackContainer = document.getElementById('feedback-container');
        this.scoreCircle = document.querySelector('.score-circle');
        this.timerElement = document.getElementById('timer');
        this.timerSeconds = document.getElementById('timer-seconds');
        this.resultsDescription = document.getElementById('results-description');
        this.finalScoreValue = document.getElementById('final-score-value');
        this.timeBonusElement = document.getElementById('time-bonus');
        this.totalScoreElement = document.getElementById('total-score');
        this.questionTypeBadge = document.getElementById('question-type-badge');
        this.leaderboard = document.getElementById('leaderboard');
        
        this.difficultySettings = {
            '10': { timePerQuestion: 60, label: 'Débutant (10 questions - 60s par question)' },
            '15': { timePerQuestion: 45, label: 'Intermédiaire (15 questions - 45s par question)' },
            '20': { timePerQuestion: 30, label: 'Expert (20 questions - 30s par question)' }
        };
        
        this.themeToggle = document.getElementById('theme-toggle');
        this.themeIcon = this.themeToggle.querySelector('.theme-icon');
        
        this.init();
    }
    
    init() {
        this.startBtn.addEventListener('click', () => this.startQuiz());
        this.prevBtn.addEventListener('click', () => this.showPreviousQuestion());
        this.nextBtn.addEventListener('click', () => this.showNextQuestion());
        this.restartBtn.addEventListener('click', () => this.restartQuiz());
        this.homeBtn.addEventListener('click', () => this.goToHome());
        
        document.addEventListener('keydown', (e) => this.handleKeyboardNavigation(e));
        
        this.initDifficultyOptions();
        this.loadLeaderboard();

        this.themeToggle.addEventListener('click', () => this.toggleTheme());
        this.loadTheme();
    }
    
    loadTheme() {
        const savedTheme = localStorage.getItem('quiz-theme') || 'light';
        document.documentElement.setAttribute('data-theme', savedTheme);
        this.updateThemeIcon(savedTheme);
    }
    
    toggleTheme() {
        const currentTheme = document.documentElement.getAttribute('data-theme') || 'light';
        const newTheme = currentTheme === 'light' ? 'dark' : 'light';
        
        document.documentElement.setAttribute('data-theme', newTheme);
        localStorage.setItem('quiz-theme', newTheme);
        this.updateThemeIcon(newTheme);
    }
    
    updateThemeIcon(theme) {
        this.themeIcon.textContent = theme === 'light' ? '🌙' : '☀️';
        this.themeToggle.setAttribute('aria-label', 
            theme === 'light' ? 'Activer le mode sombre' : 'Activer le mode clair');
    }
    
    initDifficultyOptions() {
        const difficultyOptions = document.querySelectorAll('.difficulty-option');
        difficultyOptions.forEach(option => {
            option.addEventListener('click', (e) => {
                if (e.target.type !== 'radio') {
                    const radio = option.querySelector('input[type="radio"]');
                    radio.checked = true;
                    
                    difficultyOptions.forEach(opt => opt.classList.remove('selected'));
                    option.classList.add('selected');
                }
            });
            
            const radio = option.querySelector('input[type="radio"]');
            radio.addEventListener('change', () => {
                if (radio.checked) {
                    difficultyOptions.forEach(opt => opt.classList.remove('selected'));
                    option.classList.add('selected');
                }
            });
        });
    }
    
    getSelectedDifficulty() {
        const selectedOption = document.querySelector('.difficulty-option.selected');
        return selectedOption.getAttribute('data-difficulty');
    }
    
    selectQuestions(difficulty) {
        const questionCount = parseInt(difficulty);
        const shuffled = [...quizData].sort(() => 0.5 - Math.random());
        return shuffled.slice(0, questionCount);
    }
    
    startQuiz() {
        const difficulty = this.getSelectedDifficulty();
        this.selectedQuestions = this.selectQuestions(difficulty);
        this.timePerQuestion = this.difficultySettings[difficulty].timePerQuestion;
        
        this.userAnswers = Array(this.selectedQuestions.length).fill(null);
        this.questionTimes = Array(this.selectedQuestions.length).fill(0);
        this.currentQuestionIndex = 0;
        this.showAnswers = false;
        this.answerSelected = false;
        this.score = 0;
        this.timeBonus = 0;
        this.totalScore = 0;
        this.startTime = Date.now();
        
        this.totalQuestionsSpan.textContent = this.selectedQuestions.length;
        
        this.hideScreen(this.homeScreen);
        this.showScreen(this.quizScreen);
        this.showQuestion(this.currentQuestionIndex);
        this.startQuestionTimer();
    }
    
    showQuestion(index) {
        const question = this.selectedQuestions[index];
        this.questionText.textContent = question.question;
        this.currentQuestionSpan.textContent = index + 1;
        
        this.questionTypeBadge.textContent = question.type === 'truefalse' ? 'Vrai/Faux' : 'QCM';
        this.questionTypeBadge.className = 'question-type-badge ' + question.type;
        
        this.optionsContainer.innerHTML = '';
        
        question.options.forEach((option, i) => {
            const optionElement = document.createElement('button');
            optionElement.className = 'option';
            optionElement.textContent = option;
            optionElement.setAttribute('data-index', i);
            optionElement.setAttribute('tabindex', '0');
            
            if (this.showAnswers && this.userAnswers[index] !== null) {
                if (i === question.correctAnswer) {
                    optionElement.classList.add('correct');
                } else if (i === this.userAnswers[index] && i !== question.correctAnswer) {
                    optionElement.classList.add('incorrect');
                }
                
                if (this.answerSelected) {
                    optionElement.disabled = true;
                }
            }
            
            if (this.userAnswers[index] === i) {
                optionElement.classList.add('selected');
            }
            
            optionElement.addEventListener('click', () => this.selectOption(i));
            this.optionsContainer.appendChild(optionElement);
        });
        
        this.updateNavigationButtons();
    }
    
    selectOption(optionIndex) {
        if (this.timeLeft <= 0) {
            return;
        }
        
        const timeTaken = this.timePerQuestion - this.timeLeft;
        this.questionTimes[this.currentQuestionIndex] = timeTaken;
        
        this.userAnswers[this.currentQuestionIndex] = optionIndex;
        this.answerSelected = true; 
        
        const options = document.querySelectorAll('.option');
        options.forEach(option => {
            option.disabled = true;
        });
        
        this.showAnswers = true;
        this.showQuestion(this.currentQuestionIndex);
        this.updateNavigationButtons();
    }
    
    updateNavigationButtons() {
        this.prevBtn.disabled = this.currentQuestionIndex === 0;
        
        if (this.timeLeft <= 10 && !this.answerSelected) {
            this.nextBtn.disabled = true;
            this.prevBtn.disabled = true;
        } else {
            this.nextBtn.disabled = false;
            if (this.currentQuestionIndex === 0) {
                this.prevBtn.disabled = true;
            }
        }
        
        if (this.currentQuestionIndex === this.selectedQuestions.length - 1) {
            this.nextBtn.textContent = 'Voir les résultats';
        } else {
            this.nextBtn.textContent = 'Suivant';
        }
        
        this.updateProgressBar();
    }
    
    updateProgressBar() {
        const progress = ((this.currentQuestionIndex + 1) / this.selectedQuestions.length) * 100;
        this.progressBar.style.width = `${progress}%`;
    }
        
    showPreviousQuestion() {
        if (this.currentQuestionIndex > 0) {
            if (this.questionTimer && this.userAnswers[this.currentQuestionIndex] === null) {
                const timeTaken = this.timePerQuestion - this.timeLeft;
                this.questionTimes[this.currentQuestionIndex] = timeTaken;
            }
            
            this.stopQuestionTimer();
            this.currentQuestionIndex--;
            this.showAnswers = true;
            this.answerSelected = this.userAnswers[this.currentQuestionIndex] !== null;
            this.showQuestion(this.currentQuestionIndex);
            
            if (!this.answerSelected) {
                this.startQuestionTimer();
            }
        }
    }
    
    showNextQuestion() {
        if (this.questionTimer && this.userAnswers[this.currentQuestionIndex] === null) {
            const timeTaken = this.timePerQuestion - this.timeLeft;
            this.questionTimes[this.currentQuestionIndex] = timeTaken;
        }
        
        this.stopQuestionTimer();
        this.showAnswers = true;
        
        if (this.currentQuestionIndex < this.selectedQuestions.length - 1) {
            this.currentQuestionIndex++;
            this.answerSelected = this.userAnswers[this.currentQuestionIndex] !== null;
            this.showQuestion(this.currentQuestionIndex);
            
            if (!this.answerSelected) {
                this.startQuestionTimer();
            }
        } else {
            this.calculateScore();
            this.showResults();
        }
    }
    
    startQuestionTimer() {
        const savedTime = this.questionTimes[this.currentQuestionIndex];
        
        if (savedTime && savedTime > 0) {
            this.timeLeft = Math.max(1, this.timePerQuestion - savedTime);
        } else {
            this.timeLeft = this.timePerQuestion;
        }
        
        this.updateTimerDisplay();
        this.updateNavigationButtons(); 
        
        this.questionTimer = setInterval(() => {
            this.timeLeft--;
            this.updateTimerDisplay();
            this.updateNavigationButtons();
            
            if (this.timeLeft <= 0) {
                this.endQuestionTimeUp();
            }
            
            this.timerElement.classList.remove('warning', 'danger', 'critical');
            if (this.timeLeft <= 5) {
                this.timerElement.classList.add('critical');
                this.nextBtn.disabled = true;
                this.prevBtn.disabled = true;
            } else if (this.timeLeft <= 10) {
                this.timerElement.classList.add('danger');
            } else if (this.timeLeft <= 20) {
                this.timerElement.classList.add('warning');
            }
        }, 1000);
    }
    
    stopQuestionTimer() {
        if (this.questionTimer) {
            clearInterval(this.questionTimer);
            this.questionTimer = null;
        }
    }
    
    updateTimerDisplay() {
        this.timerSeconds.textContent = this.timeLeft.toString().padStart(2, '0');
    }
    
    endQuestionTimeUp() {
        this.stopQuestionTimer();
        
        if (this.userAnswers[this.currentQuestionIndex] === null) {
            this.userAnswers[this.currentQuestionIndex] = -1; 
            this.questionTimes[this.currentQuestionIndex] = this.timePerQuestion; 
            this.answerSelected = true;
        }
        
        this.showAnswers = true;
        this.showQuestion(this.currentQuestionIndex);
        
        setTimeout(() => {
            if (this.currentQuestionIndex < this.selectedQuestions.length - 1) {
                this.currentQuestionIndex++;
                this.answerSelected = this.userAnswers[this.currentQuestionIndex] !== null;
                this.showQuestion(this.currentQuestionIndex);
                
                if (!this.answerSelected) {
                    this.startQuestionTimer();
                }
            } else {
                this.calculateScore();
                this.showResults();
            }
        }, 1500);
    }
    
    calculateScore() {
        this.score = 0;
        this.timeBonus = 0;
        
        this.userAnswers.forEach((answer, index) => {
            if (answer === this.selectedQuestions[index].correctAnswer) {
                this.score++;
                
                const timeTaken = this.questionTimes[index];
                const maxTime = this.timePerQuestion;
                const timeBonus = Math.max(0, Math.floor((maxTime - timeTaken) / 5));
                this.timeBonus += timeBonus;
            }
        });
        
        this.totalScore = this.score * 10 + this.timeBonus;
    }
    
    showResults() {
        this.stopQuestionTimer();
        this.hideScreen(this.quizScreen);
        this.showScreen(this.resultsScreen);
        
        const difficulty = this.getSelectedDifficulty();
        this.resultsDescription.textContent = this.difficultySettings[difficulty].label;
        
        this.finalScore.textContent = `${this.score}/${this.selectedQuestions.length}`;
        const percentage = Math.round((this.score / this.selectedQuestions.length) * 100);
        this.scorePercentage.textContent = `${percentage}%`;
        
        this.scoreCircle.style.background = `conic-gradient(var(--primary-color) ${percentage}%, #e2e8f0 ${percentage}%)`;
        
        this.finalScoreValue.textContent = this.score * 10;
        this.timeBonusElement.textContent = this.timeBonus;
        this.totalScoreElement.textContent = this.totalScore;
        
        if (this.score === this.selectedQuestions.length) {
            this.scoreMessage.textContent = "🎉 Excellent ! Score parfait !";
            this.scoreMessage.style.color = "var(--success-color)";
        } else if (this.score >= this.selectedQuestions.length * 0.8) {
            this.scoreMessage.textContent = "👏 Très bon score ! Excellente performance.";
            this.scoreMessage.style.color = "var(--success-color)";
        } else if (this.score >= this.selectedQuestions.length * 0.6) {
            this.scoreMessage.textContent = "💪 Bon score ! Vous avez de bonnes connaissances.";
            this.scoreMessage.style.color = "var(--primary-color)";
        } else if (this.score >= this.selectedQuestions.length * 0.4) {
            this.scoreMessage.textContent = "📚 Score correct. Continuez à pratiquer !";
            this.scoreMessage.style.color = "var(--warning-color)";
        } else {
            this.scoreMessage.textContent = "🌟 Ne vous découragez pas ! La pratique fait le maître.";
            this.scoreMessage.style.color = "var(--error-color)";
        }
        
        this.generateFeedback();
        this.saveScore();
    }
    
    generateFeedback() {
        this.feedbackContainer.innerHTML = '<h3>Détail de vos réponses :</h3>';
        
        this.selectedQuestions.forEach((question, index) => {
            const feedbackItem = document.createElement('div');
            feedbackItem.className = 'feedback-item';
            
            const questionElement = document.createElement('div');
            questionElement.className = 'feedback-question';
            questionElement.textContent = `${index + 1}. ${question.question}`;
            
            const userAnswerElement = document.createElement('div');
            const isCorrect = this.userAnswers[index] === question.correctAnswer;
            const userAnswer = this.userAnswers[index];
            
            const timeInfo = document.createElement('div');
            timeInfo.className = 'feedback-time';
            timeInfo.textContent = `Temps: ${this.questionTimes[index]}s`;
            
            if (userAnswer !== null && userAnswer !== -1) {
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
            feedbackItem.appendChild(timeInfo);
            feedbackItem.appendChild(userAnswerElement);
            feedbackItem.appendChild(explanationElement);
            this.feedbackContainer.appendChild(feedbackItem);
        });
    }
    
    saveScore() {
        const difficulty = this.getSelectedDifficulty();
        const scoreData = {
            score: this.totalScore,
            correctAnswers: this.score,
            totalQuestions: this.selectedQuestions.length,
            timeBonus: this.timeBonus,
            date: new Date().toLocaleDateString('fr-FR'),
            difficulty: difficulty
        };
        
        let leaderboard = JSON.parse(localStorage.getItem('quizLeaderboard') || '[]');
        
        leaderboard.push(scoreData);
        
        leaderboard.sort((a, b) => b.score - a.score);
        leaderboard = leaderboard.slice(0, 10);
        
        localStorage.setItem('quizLeaderboard', JSON.stringify(leaderboard));
        
        this.loadLeaderboard();
    }
    
    loadLeaderboard() {
        const leaderboard = JSON.parse(localStorage.getItem('quizLeaderboard') || '[]');
        
        if (leaderboard.length === 0) {
            this.leaderboard.innerHTML = '<p class="no-scores">Aucun score enregistré</p>';
            return;
        }
        
        this.leaderboard.innerHTML = leaderboard.map((score, index) => `
            <div class="leaderboard-item">
                <div class="leaderboard-rank">${index + 1}</div>
                <div class="leaderboard-details">
                    <div class="leaderboard-score">${score.score} points</div>
                    <div class="leaderboard-info">${score.correctAnswers}/${score.totalQuestions} - ${score.difficulty} questions</div>
                </div>
                <div class="leaderboard-date">${score.date}</div>
            </div>
        `).join('');
    }
    
    restartQuiz() {
        this.stopQuestionTimer();
        const difficulty = this.getSelectedDifficulty();
        this.selectedQuestions = this.selectQuestions(difficulty);
        this.userAnswers = Array(this.selectedQuestions.length).fill(null);
        this.questionTimes = Array(this.selectedQuestions.length).fill(0);
        this.currentQuestionIndex = 0;
        this.score = 0;
        this.timeBonus = 0;
        this.totalScore = 0;
        this.showAnswers = false;
        this.answerSelected = false;
        
        this.hideScreen(this.resultsScreen);
        this.showScreen(this.quizScreen);
        this.totalQuestionsSpan.textContent = this.selectedQuestions.length;
        this.showQuestion(this.currentQuestionIndex);
        this.startQuestionTimer();
    }
    
    goToHome() {
        this.stopQuestionTimer();
        this.currentQuestionIndex = 0;
        this.userAnswers = [];
        this.selectedQuestions = [];
        this.score = 0;
        this.timeBonus = 0;
        this.totalScore = 0;
        this.showAnswers = false;
        this.answerSelected = false;
        
        this.hideScreen(this.resultsScreen);
        this.showScreen(this.homeScreen);
    }
    
    showScreen(screen) {
        document.querySelectorAll('.screen').forEach(s => s.classList.remove('active'));
        screen.classList.add('active');
        screen.classList.add('fade-in');
    }
    
    hideScreen(screen) {
        screen.classList.remove('active');
    }
    
    handleKeyboardNavigation(event) {
        if (!this.quizScreen.classList.contains('active')) return;
        
        switch(event.key) {
            case 'ArrowLeft':
                if (!this.prevBtn.disabled) this.showPreviousQuestion();
                break;
            case 'ArrowRight':
            case 'Enter':
                if (!this.nextBtn.disabled) this.showNextQuestion();
                break;
            case '1':
            case '2':
            case '3':
            case '4':
                const optionIndex = parseInt(event.key) - 1;
                if (optionIndex >= 0 && optionIndex < 4 && !this.answerSelected) {
                    this.selectOption(optionIndex);
                }
                break;
        }
    }
}

document.addEventListener('DOMContentLoaded', () => {
    new QuizManager();
});
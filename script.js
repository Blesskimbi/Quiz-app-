// Quiz Data
const quizData = {
    tech: {
        title: "Technology Quiz",
        icon: `<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"/>`,
        questions: [
            {
                question: "What does HTML stand for?",
                options: ["Hyper Text Markup Language", "High Tech Modern Language", "Home Tool Markup Language", "Hyperlinks and Text Markup Language"],
                correct: 0
            },
            {
                question: "Which programming language is known as the 'language of the web'?",
                options: ["Python", "Java", "JavaScript", "C++"],
                correct: 2
            },
            {
                question: "What does CPU stand for?",
                options: ["Central Processing Unit", "Computer Personal Unit", "Central Program Utility", "Central Processor Universal"],
                correct: 0
            },
            {
                question: "Which company developed the Android operating system?",
                options: ["Apple", "Microsoft", "Google", "Samsung"],
                correct: 2
            },
            {
                question: "What does AI stand for in technology?",
                options: ["Advanced Intelligence", "Artificial Intelligence", "Automated Interface", "Application Integration"],
                correct: 1
            },
            {
                question: "Which protocol is used to transfer web pages?",
                options: ["FTP", "SMTP", "HTTP", "TCP"],
                correct: 2
            },
            {
                question: "What is the most popular version control system?",
                options: ["SVN", "Git", "Mercurial", "CVS"],
                correct: 1
            },
            {
                question: "Which of these is NOT a programming paradigm?",
                options: ["Object-Oriented", "Functional", "Procedural", "Mechanical"],
                correct: 3
            },
            {
                question: "What does RAM stand for?",
                options: ["Random Access Memory", "Read Access Memory", "Rapid Access Memory", "Remote Access Memory"],
                correct: 0
            },
            {
                question: "Which language is primarily used for iOS app development?",
                options: ["Java", "Kotlin", "Swift", "Ruby"],
                correct: 2
            }
        ]
    },
    business: {
        title: "Business Quiz",
        icon: `<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"/>`,
        questions: [
            {
                question: "What does ROI stand for in business?",
                options: ["Return on Investment", "Rate of Interest", "Revenue of Income", "Risk on Investment"],
                correct: 0
            },
            {
                question: "Which business model involves selling products directly to consumers?",
                options: ["B2B", "B2C", "C2C", "B2G"],
                correct: 1
            },
            {
                question: "What is a startup company that reaches a valuation of $1 billion called?",
                options: ["Dragon", "Unicorn", "Phoenix", "Griffin"],
                correct: 1
            },
            {
                question: "What does CEO stand for?",
                options: ["Chief Executive Officer", "Central Executive Officer", "Chief Execution Officer", "Corporate Executive Officer"],
                correct: 0
            },
            {
                question: "Which financial statement shows a company's revenues and expenses?",
                options: ["Balance Sheet", "Cash Flow Statement", "Income Statement", "Equity Statement"],
                correct: 2
            },
            {
                question: "What is the term for a business agreement between two or more parties?",
                options: ["Contract", "Memorandum", "Charter", "Statute"],
                correct: 0
            },
            {
                question: "What does IPO stand for?",
                options: ["Initial Public Offering", "Internal Profit Operation", "International Product Outlet", "Investment Portfolio Option"],
                correct: 0
            },
            {
                question: "Which marketing strategy focuses on unpaid promotional methods?",
                options: ["Paid Marketing", "Organic Marketing", "Affiliate Marketing", "Direct Marketing"],
                correct: 1
            },
            {
                question: "What is the term for a company's total sales before deductions?",
                options: ["Net Revenue", "Gross Revenue", "Operating Income", "EBITDA"],
                correct: 1
            },
            {
                question: "Which business structure provides limited liability protection?",
                options: ["Sole Proprietorship", "Partnership", "LLC", "None of the above"],
                correct: 2
            }
        ]
    },
    history: {
        title: "History Quiz",
        icon: `<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253"/>`,
        questions: [
            {
                question: "In which year did World War II end?",
                options: ["1943", "1944", "1945", "1946"],
                correct: 2
            },
            {
                question: "Who was the first President of the United States?",
                options: ["Thomas Jefferson", "George Washington", "Abraham Lincoln", "John Adams"],
                correct: 1
            },
            {
                question: "Which ancient wonder is the only one still standing?",
                options: ["Hanging Gardens of Babylon", "Colossus of Rhodes", "Great Pyramid of Giza", "Lighthouse of Alexandria"],
                correct: 2
            },
            {
                question: "What year did the Berlin Wall fall?",
                options: ["1987", "1988", "1989", "1990"],
                correct: 2
            },
            {
                question: "Who was known as the 'Maid of Orleans'?",
                options: ["Marie Antoinette", "Joan of Arc", "Catherine the Great", "Eleanor of Aquitaine"],
                correct: 1
            },
            {
                question: "Which empire was ruled by Julius Caesar?",
                options: ["Greek Empire", "Ottoman Empire", "Roman Empire", "Byzantine Empire"],
                correct: 2
            },
            {
                question: "In which year did Christopher Columbus reach the Americas?",
                options: ["1490", "1492", "1494", "1496"],
                correct: 1
            },
            {
                question: "What was the name of the ship that brought the Pilgrims to America?",
                options: ["Santa Maria", "Mayflower", "Endeavour", "Discovery"],
                correct: 1
            },
            {
                question: "Who wrote 'The Communist Manifesto'?",
                options: ["Vladimir Lenin", "Joseph Stalin", "Karl Marx", "Leon Trotsky"],
                correct: 2
            },
            {
                question: "Which civilization built Machu Picchu?",
                options: ["Aztec", "Maya", "Inca", "Olmec"],
                correct: 2
            }
        ]
    }
};

// Helper functions for localStorage
function saveToStorage(key, value) {
    localStorage.setItem(key, JSON.stringify(value));
}

function getFromStorage(key) {
    const item = localStorage.getItem(key);
    return item ? JSON.parse(item) : null;
}

function clearStorage(key) {
    localStorage.removeItem(key);
}

// Navigation Functions (index.html)
function selectCategory(category) {
    saveToStorage('currentCategory', category);
    window.location.href = `start-quiz.html?category=${category}`;
}

// Start Quiz Page Functions (start-quiz.html)
function initStartPage(category) {
    const data = quizData[category];
    if (!data) {
        window.location.href = 'index.html';
        return;
    }
    
    saveToStorage('currentCategory', category);
    
    document.getElementById('categoryTitle').textContent = data.title;
    document.getElementById('categoryIcon').innerHTML = data.icon;
}

function beginQuiz() {
    const category = getFromStorage('currentCategory');
    if (!category) {
        window.location.href = 'index.html';
        return;
    }
    
    // Initialize quiz state
    saveToStorage('quizState', {
        currentQuestionIndex: 0,
        score: 0,
        answeredQuestions: 0,
        streak: 0,
        maxStreak: 0,
        timer: 600,
        userAnswers: []
    });
    
    window.location.href = 'quiz.html';
}

// Quiz Page Functions (quiz.html)
function initQuizPage() {
    const category = getFromStorage('currentCategory');
    const quizState = getFromStorage('quizState');
    
    if (!category || !quizState) {
        window.location.href = 'index.html';
        return;
    }
    
    const data = quizData[category];
    document.getElementById('quizCategoryTitle').textContent = data.title;
    
    startTimer();
    loadQuestion();
}

let timerInterval = null;

function startTimer() {
    const quizState = getFromStorage('quizState');
    
    timerInterval = setInterval(() => {
        const state = getFromStorage('quizState');
        state.timer--;
        saveToStorage('quizState', state);
        updateTimerDisplay();
        
        if (state.timer <= 60) {
            document.getElementById('timerDisplay').classList.add('timer-warning', 'text-red-500');
        }
        
        if (state.timer <= 0) {
            clearInterval(timerInterval);
            endQuiz();
        }
    }, 1000);
}

function updateTimerDisplay() {
    const quizState = getFromStorage('quizState');
    const minutes = Math.floor(quizState.timer / 60);
    const seconds = quizState.timer % 60;
    document.getElementById('timerDisplay').textContent = 
        `${minutes}:${seconds.toString().padStart(2, '0')}`;
}

function loadQuestion() {
    const category = getFromStorage('currentCategory');
    const quizState = getFromStorage('quizState');
    const data = quizData[category];
    const question = data.questions[quizState.currentQuestionIndex];
    
    document.getElementById('feedbackMessage').classList.add('hidden');
    document.getElementById('nextButton').classList.add('hidden');
    
    document.getElementById('questionText').textContent = question.question;
    document.getElementById('currentQuestion').textContent = quizState.currentQuestionIndex + 1;
    
    const progressPercent = ((quizState.currentQuestionIndex + 1) / 10) * 100;
    document.getElementById('progressBar').style.width = progressPercent + '%';
    
    const container = document.getElementById('optionsContainer');
    container.innerHTML = '';
    
    question.options.forEach((option, index) => {
        const button = document.createElement('button');
        button.className = 'option-btn w-full text-left p-4 rounded-lg border-2 border-gray-700 bg-gray-800 hover:border-red-500 hover:bg-gray-700 transition';
        button.innerHTML = `
            <div class="flex items-center space-x-3">
                <div class="w-8 h-8 rounded-full bg-gray-700 flex items-center justify-center font-semibold">
                    ${String.fromCharCode(65 + index)}
                </div>
                <div class="flex-1">${option}</div>
            </div>
        `;
        button.onclick = () => selectAnswer(index);
        container.appendChild(button);
    });
    
    updateScoreDisplay();
}

function selectAnswer(index) {
    const category = getFromStorage('currentCategory');
    const quizState = getFromStorage('quizState');
    const data = quizData[category];
    const question = data.questions[quizState.currentQuestionIndex];
    const isCorrect = index === question.correct;
    
    // Update state
    quizState.answeredQuestions++;
    
    quizState.userAnswers.push({
        question: question.question,
        userAnswer: index,
        correctAnswer: question.correct,
        options: question.options,
        isCorrect: isCorrect
    });
    
    if (isCorrect) {
        quizState.score++;
        quizState.streak++;
        quizState.maxStreak = Math.max(quizState.maxStreak, quizState.streak);
    } else {
        quizState.streak = 0;
    }
    
    saveToStorage('quizState', quizState);
    
    // Disable all buttons and show feedback
    const buttons = document.querySelectorAll('.option-btn');
    buttons.forEach((btn, i) => {
        btn.onclick = null;
        btn.classList.remove('hover:border-red-500', 'hover:bg-gray-700');
        if (i === question.correct) {
            btn.classList.add('correct', 'border-green-500');
        } else if (i === index && !isCorrect) {
            btn.classList.add('incorrect', 'border-red-500');
        }
    });
    
    updateScoreDisplay();
    showFeedback(isCorrect, question.options[question.correct]);
    
    document.getElementById('nextButton').classList.remove('hidden');
}

function updateScoreDisplay() {
    const quizState = getFromStorage('quizState');
    
    document.getElementById('currentScore').textContent = `${quizState.score}/${quizState.answeredQuestions}`;
    const streakEl = document.getElementById('streakDisplay');
    streakEl.textContent = `🔥 ${quizState.streak}`;
    
    if (quizState.streak >= 3) {
        streakEl.classList.add('streak-animation');
        setTimeout(() => streakEl.classList.remove('streak-animation'), 500);
    }
}

function showFeedback(isCorrect, correctAnswer) {
    const quizState = getFromStorage('quizState');
    const feedbackMsg = document.getElementById('feedbackMessage');
    const feedbackIcon = document.getElementById('feedbackIcon');
    const feedbackTitle = document.getElementById('feedbackTitle');
    const feedbackText = document.getElementById('feedbackText');
    
    feedbackMsg.classList.remove('hidden', 'border-green-500', 'border-red-500');
    
    if (isCorrect) {
        feedbackMsg.classList.add('border-green-500');
        feedbackIcon.innerHTML = `
            <svg class="w-8 h-8 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"/>
            </svg>
        `;
        feedbackTitle.textContent = 'Correct!';
        feedbackTitle.className = 'font-semibold text-lg mb-1 text-green-500';
        
        if (quizState.streak >= 3) {
            feedbackText.textContent = `Great job! You're on a ${quizState.streak} question streak! 🔥`;
        } else {
            feedbackText.textContent = 'Well done! Keep up the great work!';
        }
    } else {
        feedbackMsg.classList.add('border-red-500');
        feedbackIcon.innerHTML = `
            <svg class="w-8 h-8 text-red-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10 14l2-2m0 0l2-2m-2 2l-2-2m2 2l2 2m7-2a9 9 0 11-18 0 9 9 0 0118 0z"/>
            </svg>
        `;
        feedbackTitle.textContent = 'Incorrect';
        feedbackTitle.className = 'font-semibold text-lg mb-1 text-red-500';
        feedbackText.textContent = `The correct answer is: ${correctAnswer}`;
    }
}

function nextQuestion() {
    const quizState = getFromStorage('quizState');
    quizState.currentQuestionIndex++;
    saveToStorage('quizState', quizState);
    
    if (quizState.currentQuestionIndex >= 10) {
        endQuiz();
    } else {
        loadQuestion();
    }
}

function endQuiz() {
    if (timerInterval) {
        clearInterval(timerInterval);
    }
    
    const quizState = getFromStorage('quizState');
    const category = getFromStorage('currentCategory');
    
    // Save results
    saveToStorage('quizResults', {
        score: quizState.score,
        maxStreak: quizState.maxStreak,
        userAnswers: quizState.userAnswers,
        category: category
    });
    
    window.location.href = 'results.html';
}

// Results Page Functions (results.html)
function displayResults() {
    const results = getFromStorage('quizResults');
    
    if (!results) {
        window.location.href = 'index.html';
        return;
    }
    
    const score = results.score;
    const maxStreak = results.maxStreak;
    const userAnswers = results.userAnswers;
    const category = results.category;
    
    const percentage = Math.round((score / 10) * 100);
    
    document.getElementById('resultsSubtitle').textContent = 
        `You scored ${score} out of 10 questions in ${quizData[category].title}`;
    document.getElementById('finalScore').textContent = `${score}/10`;
    document.getElementById('accuracy').textContent = `${percentage}%`;
    document.getElementById('bestStreak').textContent = `${maxStreak} 🔥`;
    
    // Display question review
    const reviewContainer = document.getElementById('reviewContainer');
    reviewContainer.innerHTML = '';
    
    userAnswers.forEach((answer, index) => {
        const card = document.createElement('div');
        card.className = `bg-gray-900 border-2 ${answer.isCorrect ? 'border-green-500/30' : 'border-red-500/30'} rounded-xl p-6`;
        
        card.innerHTML = `
            <div class="flex items-start space-x-4">
                <div class="flex-shrink-0">
                    ${answer.isCorrect ? 
                        '<svg class="w-6 h-6 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"/></svg>' :
                        '<svg class="w-6 h-6 text-red-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10 14l2-2m0 0l2-2m-2 2l-2-2m2 2l2 2m7-2a9 9 0 11-18 0 9 9 0 0118 0z"/></svg>'
                    }
                </div>
                <div class="flex-1">
                    <div class="font-semibold mb-2">Question ${index + 1}</div>
                    <div class="text-gray-300 mb-3">${answer.question}</div>
                    <div class="space-y-2">
                        <div class="text-sm">
                            <span class="text-gray-400">Your answer:</span>
                            <span class="${answer.isCorrect ? 'text-green-400' : 'text-red-400'} font-medium ml-2">
                                ${answer.options[answer.userAnswer]}
                            </span>
                        </div>
                        ${!answer.isCorrect ? `
                            <div class="text-sm">
                                <span class="text-gray-400">Correct answer:</span>
                                <span class="text-green-400 font-medium ml-2">
                                    ${answer.options[answer.correctAnswer]}
                                </span>
                            </div>
                        ` : ''}
                    </div>
                </div>
            </div>
        `;
        
        reviewContainer.appendChild(card);
    });
}

function retakeQuiz() {
    const category = getFromStorage('currentCategory');
    clearStorage('quizState');
    clearStorage('quizResults');
    window.location.href = `start-quiz.html?category=${category}`;
}
// ДАННЫЕ МАТЕМАТИЧЕСКИХ РАЗДЕЛОВ

const topics = {
    combinatorics: {
        number: "01",
        title: "Комбинаторика",
        description: "Научимся определять количество возможных вариантов."
    },

    divisibility: {
        number: "02",
        title: "Делимость чисел",
        description: "Изучаем делители, кратные и признаки делимости."
    },

    gcdlcm: {
        number: "03",
        title: "НОД и НОК",
        description: "Учимся находить наибольший общий делитель и наименьшее общее кратное."
    },

    motion: {
        number: "04",
        title: "Задачи на движение",
        description: "Изучаем скорость, время и расстояние."
    }
};

// ОТКРЫТИЕ РАЗДЕЛОВ

function openTopic(topicName) {
    const topic = topics[topicName];

    if (!topic) return;

    document.getElementById("home").hidden = true;
    document.getElementById("topic-page").hidden = false;

    document.getElementById("topic-number").textContent =
        "ТЕМА " + topic.number;

    document.getElementById("topic-title").textContent =
        topic.title;

    document.getElementById("topic-description").textContent =
        topic.description;

    const isCombinatorics = topicName === "combinatorics";

    document.getElementById("topic-message").hidden =
        isCombinatorics;

    document.getElementById("combinatorics-learning").hidden =
        !isCombinatorics;
const isDivisibility = topicName === "divisibility";

document.getElementById("divisibility-learning").hidden = !isDivisibility;

if (isDivisibility) {
    restartDivQuiz();
}

document.getElementById("topic-message").hidden =
    isCombinatorics || isDivisibility;
    if (isCombinatorics) {
        restartQuiz();
    }

    window.scrollTo(0, 0);
}

// ВОЗВРАТ НА ГЛАВНУЮ

function goHome() {
    document.getElementById("topic-page").hidden = true;
    document.getElementById("home").hidden = false;

    window.scrollTo(0, 0);
}

// ЗАДАНИЯ ТРЁХ УРОВНЕЙ

const questionLevels = {

    easy: [
        {
            question: "У Маши есть 3 юбки и 2 блузки. Сколько комплектов можно составить?",
            answers: ["5", "6", "9", "3"],
            correct: 1,
            explanation: "3 × 2 = 6 комплектов."
        },
        {
            question: "В магазине есть 4 вида мороженого и 2 вида рожков. Сколько вариантов можно выбрать?",
            answers: ["6", "8", "4", "2"],
            correct: 1,
            explanation: "4 × 2 = 8 вариантов."
        },
        {
            question: "Есть 3 цвета карандашей и 3 вида блокнотов. Сколько пар можно составить?",
            answers: ["6", "9", "12", "3"],
            correct: 1,
            explanation: "3 × 3 = 9 пар."
        }
    ],

    medium: [
        {
            question: "У Пети 3 футболки, 2 пары брюк и 2 пары обуви. Сколько комплектов одежды он может составить?",
            answers: ["7", "12", "14", "9"],
            explanation: "3 × 2 × 2 = 12. Внимание: правильный ответ — 12.",
            correct: 1
        },
        {
            question: "В кафе можно выбрать 2 супа или 3 салата. Если выбрать только одно блюдо, сколько вариантов есть?",
            answers: ["6", "5", "3", "2"],
            correct: 1,
            explanation: "2 + 3 = 5 вариантов. Здесь мы складываем, так как выбираем одно из блюд."
        },
        {
            question: "Есть 4 маршрута до парка и 2 маршрута обратно. Сколько разных способов сходить в парк и вернуться?",
            answers: ["6", "8", "4", "2"],
            correct: 1,
            explanation: "4 × 2 = 8 способов."
        }
    ],

    hard: [
        {
            question: "В столовой предлагают 3 первых блюда, 4 вторых и 2 напитка. Сколько разных обедов из трёх блюд можно составить?",
            answers: ["9", "12", "24", "18"],
            correct: 2,
            explanation: "3 × 4 × 2 = 24 обеда."
        },
        {
            question: "Из города в деревню ведут 3 дороги, а из деревни в посёлок — 4 дороги. Сколько маршрутов из города в посёлок через деревню?",
            answers: ["7", "12", "16", "9"],
            correct: 1,
            explanation: "3 × 4 = 12 маршрутов."
        },
        {
            question: "В магазине есть 3 вида тетрадей и 2 вида ручек. Можно купить либо одну тетрадь, либо одну ручку, либо комплект из тетради и ручки. Сколько вариантов покупки?",
            answers: ["5", "6", "11", "12"],
            correct: 2,
            explanation: "3 + 2 + (3 × 2) = 11 вариантов."
        }
    ]
};

// НАСТРОЙКИ ТРЕНИРОВКИ

let currentLevel = "easy";
let currentQuestion = 0;
let score = 0;
let answered = false;

// ВЫБОР УРОВНЯ

function selectLevel(level, button) {
    if (!questionLevels[level]) return;

    currentLevel = level;

    document.querySelectorAll(".level-button").forEach(item => {
        item.classList.remove("active");
    });

    button.classList.add("active");

    restartQuiz();
}

// ПОЛУЧЕНИЕ ЗАДАНИЙ ВЫБРАННОГО УРОВНЯ

function getQuestions() {
    return questionLevels[currentLevel];
}

// ПОКАЗ ВОПРОСА

function showQuestion() {
    const questions = getQuestions();
    const question = questions[currentQuestion];

    document.getElementById("quiz-progress").textContent =
        "Задание " + (currentQuestion + 1) +
        " из " + questions.length;

    document.getElementById("quiz-question").textContent =
        question.question;

    document.getElementById("quiz-feedback").textContent = "";

    document.getElementById("next-question").hidden = true;
    document.getElementById("quiz-result").hidden = true;

    const container = document.getElementById("quiz-answers");
    container.innerHTML = "";

   
    const shuffledAnswers = question.answers
        .map((answer, index) => ({
            text: answer,
            originalIndex: index
        }))
        .sort(() => Math.random() - 0.5);

    shuffledAnswers.forEach((answer) => {
        const button = document.createElement("button");

       button.className = "answer-button";
       button.textContent = answer.text;

       // Сохраняем исходный номер ответа
       button.dataset.originalIndex = answer.originalIndex;

        button.addEventListener("click", function() {
            checkAnswer(answer.originalIndex);
        });

        container.appendChild(button);
    });

    answered = false;
}

// ПРОВЕРКА ОТВЕТА

function checkAnswer(selectedIndex) {
    if (answered) return;

    answered = true;

    const question = getQuestions()[currentQuestion];

    const buttons = document.querySelectorAll(".answer-button");

    const feedback = document.getElementById("quiz-feedback");

    // Проверяем выбранный ответ
    if (selectedIndex === question.correct) {
        score++;

        feedback.textContent =
            "✅ Правильно! " + question.explanation;
    } else {
        feedback.textContent =
            "❌ Неправильно! Правильный ответ: " +
            question.answers[question.correct] +
            ". " + question.explanation;
    }

    // Правильно подсвечиваем ответы с учётом перемешивания
    buttons.forEach(button => {
        const originalIndex = Number(button.dataset.originalIndex);

        button.disabled = true;

        if (originalIndex === question.correct) {
            button.classList.add("correct");
        }

        if (
            originalIndex === selectedIndex &&
            selectedIndex !== question.correct
        ) {
            button.classList.add("wrong");
        }
    });

    const nextButton = document.getElementById("next-question");

    nextButton.textContent =
        currentQuestion === getQuestions().length - 1
            ? "Посмотреть результат"
            : "Следующее задание →";

    nextButton.hidden = false;
} 

// СЛЕДУЮЩИЙ ВОПРОС

function nextQuestion() {
    currentQuestion++;

    if (currentQuestion < getQuestions().length) {
        showQuestion();
    } else {
        showResult();
    }
}

// РЕЗУЛЬТАТ ТРЕНИРОВКИ

function showResult() {
    document.getElementById("quiz-progress").hidden = true;
    document.getElementById("quiz-question").hidden = true;
    document.getElementById("quiz-answers").hidden = true;
    document.getElementById("quiz-feedback").hidden = true;
    document.getElementById("next-question").hidden = true;

    document.getElementById("quiz-result").hidden = false;

    document.getElementById("quiz-score").textContent =
        "Твой результат: " + score + " из " +
        getQuestions().length + " правильных ответов!";
}

// ПОВТОРНАЯ ТРЕНИРОВКА

function restartQuiz() {
    currentQuestion = 0;
    score = 0;

    document.getElementById("quiz-progress").hidden = false;
    document.getElementById("quiz-question").hidden = false;
    document.getElementById("quiz-answers").hidden = false;
    document.getElementById("quiz-feedback").hidden = false;

    showQuestion();
}

console.log("Обновлённый модуль комбинаторики загружен!");
// ===== ТРЕНАЖЁР «ДЕЛИМОСТЬ ЧИСЕЛ» =====

function checkDivisibility() {
    const input = document.getElementById("div-number");
    const result = document.getElementById("div-check-result");

    const number = Number(input.value);

    result.hidden = false;

    if (
        input.value.trim() === "" ||
        !Number.isInteger(number) ||
        number < 1
    ) {
        result.innerHTML = "⚠️ Введи натуральное число больше нуля.";
        return;
    }

    const divisors = [2, 3, 5, 9, 10];

    let html = `<strong>Результат для числа ${number}:</strong><br><br>`;

    divisors.forEach(divisor => {
        if (number % divisor === 0) {
            html += `✅ Делится на ${divisor} без остатка.<br>`;
        } else {
            html += `❌ Не делится на ${divisor} без остатка.<br>`;
        }
    });

    let type = "";

    if (number === 1) {
        type = "Число 1 не является ни простым, ни составным.";
    } else {
        let isPrime = true;

        for (let i = 2; i <= Math.sqrt(number); i++) {
            if (number % i === 0) {
                isPrime = false;
                break;
            }
        }

        type = isPrime
            ? "⭐ Это простое число."
            : "🔷 Это составное число.";
    }

    html += `<br><strong>${type}</strong>`;

    result.innerHTML = html;
}
// ===== ТЕСТ «ДЕЛИМОСТЬ ЧИСЕЛ» =====

const divisibilityQuestions = [
    {
        question: "Какое число делится на 2 без остатка?",
        answers: ["15", "24", "31", "45"],
        correct: 1,
        explanation: "24 заканчивается на чётную цифру 4."
    },
    {
        question: "На какое число делится 135?",
        answers: ["На 2", "На 10", "На 5", "Ни на одно из них"],
        correct: 2,
        explanation: "Число 135 заканчивается на 5, поэтому делится на 5."
    },
    {
        question: "Делится ли число 234 на 3?",
        answers: ["Да", "Нет", "Только с остатком", "Нельзя определить"],
        correct: 0,
        explanation: "2 + 3 + 4 = 9. Сумма цифр делится на 3."
    },
    {
        question: "Какое число является простым?",
        answers: ["9", "15", "17", "21"],
        correct: 2,
        explanation: "У числа 17 только два делителя: 1 и 17."
    },
    {
        question: "Какое утверждение верно?",
        answers: [
            "Число 1 — простое",
            "Число 10 делится на 9",
            "Число 90 делится на 10",
            "Число 25 делится на 2"
        ],
        correct: 2,
        explanation: "Число 90 заканчивается на 0, поэтому делится на 10."
    }
];

let currentDivQuestion = 0;
let divScore = 0;
let divAnswered = false;


// Показываем вопрос

function showDivQuestion() {
    const question = divisibilityQuestions[currentDivQuestion];
    // Снова показываем элементы теста
    document.getElementById("div-quiz-progress").hidden = false;
    document.getElementById("div-quiz-question").hidden = false;
    document.getElementById("div-quiz-answers").hidden = false;
    document.getElementById("div-quiz-feedback").hidden = false;
    
    document.getElementById("div-quiz-progress").textContent =
        "Задание " + (currentDivQuestion + 1) +
        " из " + divisibilityQuestions.length;

    document.getElementById("div-quiz-question").textContent =
        question.question;

    document.getElementById("div-quiz-feedback").textContent = "";

    document.getElementById("div-next-question").hidden = true;
    document.getElementById("div-quiz-result").hidden = true;

    const container = document.getElementById("div-quiz-answers");
    container.innerHTML = "";

    // Перемешиваем варианты ответов
    const shuffledAnswers = question.answers
        .map((answer, index) => ({
            text: answer,
            originalIndex: index
        }))
        .sort(() => Math.random() - 0.5);

    shuffledAnswers.forEach((answer) => {
        const button = document.createElement("button");

        button.className = "answer-button";
        button.textContent = answer.text;
        button.dataset.originalIndex = answer.originalIndex;

        button.addEventListener("click", function() {
            checkDivAnswer(answer.originalIndex);
        });

        container.appendChild(button);
    });

    divAnswered = false;
}


// Проверяем ответ

function checkDivAnswer(selectedIndex) {
    if (divAnswered) return;

    divAnswered = true;

    const question = divisibilityQuestions[currentDivQuestion];
    const buttons = document.querySelectorAll("#div-quiz-answers button");
    const feedback = document.getElementById("div-quiz-feedback");

    if (selectedIndex === question.correct) {
        divScore++;

        feedback.textContent =
            "✅ Правильно! " + question.explanation;
    } else {
        feedback.textContent =
            "❌ Неверно. Правильный ответ: " +
            question.answers[question.correct] +
            ". " + question.explanation;
    }

    buttons.forEach((button) => {
        button.disabled = true;

        const originalIndex = Number(button.dataset.originalIndex);

        if (originalIndex === question.correct) {
            button.style.borderColor = "#2e9d50";
            button.style.backgroundColor = "#e3f7e8";
        } else if (originalIndex === selectedIndex) {
            button.style.borderColor = "#d94343";
            button.style.backgroundColor = "#fde8e8";
        }
    });

    const nextButton = document.getElementById("div-next-question");
    nextButton.hidden = false;

    if (currentDivQuestion === divisibilityQuestions.length - 1) {
        nextButton.textContent = "Посмотреть результат";
    } else {
        nextButton.textContent = "Следующий вопрос →";
    }
}


// Переходим к следующему вопросу

function nextDivQuestion() {
    if (!divAnswered) return;
    currentDivQuestion++;

    if (currentDivQuestion < divisibilityQuestions.length) {
        showDivQuestion();
    } else {
        showDivResult();
    }
}


// Показываем результат

function showDivResult() {
    document.getElementById("div-quiz-progress").hidden = true;
    document.getElementById("div-quiz-question").hidden = true;
    document.getElementById("div-quiz-answers").hidden = true;
    document.getElementById("div-quiz-feedback").hidden = true;
    document.getElementById("div-next-question").hidden = true;

    document.getElementById("div-quiz-result").hidden = false;

    document.getElementById("div-quiz-score").textContent =
        `Твой результат: ${divScore} из ${divisibilityQuestions.length} правильных ответов!`;
}


// Начинаем тест заново

function restartDivQuiz() {
    currentDivQuestion = 0;
    divScore = 0;
    divAnswered = false;

    showDivQuestion();
}
// តំណភ្ជាប់ Google Sheets Web App URL ថ្មី
const GOOGLE_SHEET_URL = 'https://script.google.com/macros/s/AKfycbwz7NRbuvJ23uaLswqv2pQxi9JOH3Hcg9cm8ysl6sb-Ky-gJt_P2z5oCzdbD7XhuVY/exec';

// ១. រចនាសម្ព័ន្ធមុខវិជ្ជា និងបញ្ជីវិញ្ញាសា
const examCatalog = {
    general: {
        title: '📖 វប្បធម៌ទូទៅ',
        exams: [
            {
                id: 'general-set1',
                title: 'វិញ្ញាសាទី ១',
                duration: 90,
                getData: () => (typeof generalSet1 !== 'undefined') ? generalSet1 : []
            },
            {
                id: 'general-set2',
                title: 'វិញ្ញាសាទី ២',
                duration: 90,
                getData: () => (typeof generalSet2 !== 'undefined') ? generalSet2 : []
            },
            {
                id: 'general-set3',
                title: 'វិញ្ញាសាទី ៣',
                duration: 90,
                getData: () => (typeof generalSet3 !== 'undefined') ? generalSet3 : []
            },
            {
                id: 'general-set4',
                title: 'វិញ្ញាសាទី ៤',
                duration: 90,
                getData: () => (typeof generalSet4 !== 'undefined') ? generalSet4 : []
            },
            {
                id: 'general-set5',
                title: 'វិញ្ញាសាទី ៥',
                duration: 90,
                getData: () => (typeof generalSet5 !== 'undefined') ? generalSet5 : []
            },
            {
                id: 'general-set6',
                title: 'វិញ្ញាសាទី ៦',
                duration: 90,
                getData: () => (typeof generalSet6 !== 'undefined') ? generalSet6 : []
            },
            {
                id: 'general-set7',
                title: 'វិញ្ញាសាទី ៧',
                duration: 90,
                getData: () => (typeof generalSet7 !== 'undefined') ? generalSet7 : []
            },
            {
                id: 'general-set8',
                title: 'វិញ្ញាសាទី ៨',
                duration: 90,
                getData: () => (typeof generalSet8 !== 'undefined') ? generalSet8 : []
            },
            {
                id: 'general-set9',
                title: 'វិញ្ញាសាទី ៩',
                duration: 90,
                getData: () => (typeof generalSet9 !== 'undefined') ? generalSet9 : []
            },
            {
                id: 'general-set10',
                title: 'វិញ្ញាសាទី ១០',
                duration: 90,
                getData: () => (typeof generalSet10 !== 'undefined') ? generalSet10 : []
            }
        ]
    },
    law: {
        title: '⚖️ ច្បាប់ និងរដ្ឋបាល',
        exams: [
            {
                id: 'law-set1',
                title: 'វិញ្ញាសាទី ១',
                duration: 90,
                getData: () => (typeof lawSet1 !== 'undefined') ? lawSet1 : []
            }
        ]
    },
    iq: {
        title: '🧠 IQ និងតក្កវិទ្យា',
        exams: [
            {
                id: 'iq-set1',
                title: 'វិញ្ញាសាទី ១',
                duration: 10,
                getData: () => (typeof iqSet1 !== 'undefined') ? iqSet1 : []
            }
        ]
    },
    policeDocs: {
        title: '👮 ឯកសារត្រៀមប្រឡងនិស្សិត និងសិស្សនគរបាល',
        isPdf: true,
        exams: Array.from({ length: 20 }, (_, i) => ({
            id: `police-pdf-${i + 1}`,
            title: `ឯកសារត្រៀមប្រឡងនគរបាល ឈុតទី ${i + 1}`,
            file: `documents/police/police-doc${i + 1}.pdf`
        }))
    }
};

const khmerLetters = ['ក', 'ខ', 'គ', 'ឃ', 'ង', 'ច'];

let activeQuizData = [];
let timerInterval;
let timeLeft = 300;

// បើកមើលបញ្ជីវិញ្ញាសា ឬឯកសារ PDF ក្នុងមុខវិជ្ជាណាមួយ
function openCategory(categoryKey) {
    const category = examCatalog[categoryKey];
    if (!category) return;

    document.getElementById('category-step').classList.add('hidden');
    document.getElementById('exam-list-step').classList.remove('hidden');
    document.getElementById('selected-category-title').innerText = category.title;

    const listContainer = document.getElementById('exam-cards-container');
    listContainer.innerHTML = '';

    category.exams.forEach((exam) => {
        const card = document.createElement('div');
        card.className = 'exam-item-card';

        if (category.isPdf) {
            // បង្ហាញសម្រាប់ឯកសារ PDF
            card.innerHTML = `
                <div class="exam-item-info">
                    <h4>${exam.title}</h4>
                    <div class="exam-meta">
                        <span>📄 ឯកសារ PDF</span>
                    </div>
                </div>
                <a href="${exam.file}" target="_blank" class="btn-start-exam" style="text-decoration: none; display: inline-block; text-align: center;">
                    បើកមើល / ទាញយក ➜
                </a>
            `;
        } else {
            // បង្ហាញសម្រាប់សំណួរប្រឡងធម្មតា
            const count = exam.getData().length;
            card.innerHTML = `
                <div class="exam-item-info">
                    <h4>${exam.title}</h4>
                    <div class="exam-meta">
                        <span>📝 ${count} សំណួរ</span>
                        <span>⏱ ${exam.duration} នាទី</span>
                    </div>
                </div>
                <button type="button" class="btn-start-exam" onclick="startExam('${categoryKey}', '${exam.id}')">
                    ចាប់ផ្តើមប្រឡង ➜
                </button>
            `;
        }
        listContainer.appendChild(card);
    });
}

// ត្រឡប់ទៅជ្រើសរើសមុខវិជ្ជាវិញ
function backToCategories() {
    document.getElementById('exam-list-step').classList.add('hidden');
    document.getElementById('category-step').classList.remove('hidden');
}

// ចាប់ផ្តើមប្រឡងវិញ្ញាសាដែលបានចុច
function startExam(categoryKey, examId) {
    const username = document.getElementById('username').value.trim();
    if (!username) {
        alert('សូមបញ្ចូលឈ្មោះរបស់អ្នកជាមុនសិន!');
        document.getElementById('username').focus();
        return;
    }

    const category = examCatalog[categoryKey];
    const exam = category.exams.find(e => e.id === examId);
    if (!exam) return;

    activeQuizData = exam.getData();
    if (!activeQuizData || activeQuizData.length === 0) {
        alert('វិញ្ញាសានេះមិនទាន់មានសំណួរនៅឡើយទេ! សូមជ្រើសរើសវិញ្ញាសាផ្សេង។');
        return;
    }

    timeLeft = exam.duration * 60;
    document.getElementById('welcome-msg').innerText = `បេក្ខជន៖ ${username}`;
    document.getElementById('exam-title-display').innerText = `${category.title} — ${exam.title}`;

    document.getElementById('login-section').classList.add('hidden');
    document.getElementById('quiz-section').classList.remove('hidden');
    renderQuestions();
    startTimer();
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

function updateProgress() {
    const total = activeQuizData.length;
    if (total === 0) return;
    let answered = 0;
    for (let i = 0; i < total; i++) {
        if (document.querySelector(`input[name="q${i}"]:checked`)) {
            answered++;
        }
    }
    const percent = Math.round((answered / total) * 100);
    document.getElementById('progress-text').innerText = `${answered} / ${total} សំណួរ (${percent}%)`;
    document.getElementById('progress-fill').style.width = `${percent}%`;
}

function renderQuestions() {
    const container = document.getElementById('questions-container');
    container.innerHTML = '';
    activeQuizData.forEach((item, qIndex) => {
        const card = document.createElement('div');
        card.className = 'question-card';
        let optionsHTML = '';
        item.options.forEach((opt, oIndex) => {
            const letter = khmerLetters[oIndex] || (oIndex + 1);
            optionsHTML += `
                <label class="option-label">
                    <input type="radio" name="q${qIndex}" value="${oIndex}" onchange="updateProgress()">
                    <span class="option-letter">${letter}</span>
                    <span>${opt}</span>
                </label>
            `;
        });
        card.innerHTML = `
            <span class="question-category">${item.category}</span>
            <div class="question-title">${qIndex + 1}. ${item.question}</div>
            <div>${optionsHTML}</div>
        `;
        container.appendChild(card);
    });
    updateProgress();
}

function startTimer() {
    clearInterval(timerInterval);
    const badge = document.getElementById('timer-display');
    badge.classList.remove('timer-warning');
    updateTimerDisplay();

    timerInterval = setInterval(() => {
        timeLeft--;
        updateTimerDisplay();
        if (timeLeft <= 60) {
            badge.classList.add('timer-warning');
        }
        if (timeLeft <= 0) {
            clearInterval(timerInterval);
            alert('អស់ម៉ោងប្រឡងហើយ! ប្រព័ន្ធនឹងបញ្ជូនចម្លើយរបស់អ្នកដោយស្វ័យប្រវត្តិ។');
            submitQuiz();
        }
    }, 1000);
}

function updateTimerDisplay() {
    const mins = String(Math.floor(timeLeft / 60)).padStart(2, '0');
    const secs = String(timeLeft % 60).padStart(2, '0');
    document.getElementById('timer-display').innerText = `⏱ ${mins}:${secs}`;
}

function saveResultToGoogleSheet(payload) {
    if (!GOOGLE_SHEET_URL) return;
    fetch(GOOGLE_SHEET_URL, {
        method: 'POST',
        mode: 'no-cors',
        headers: { 'Content-Type': 'text/plain;charset=utf-8' },
        body: JSON.stringify(payload)
    })
    .then(() => console.log('បានផ្ញើលទ្ធផលទៅ Google Sheet រួចរាល់!'))
    .catch(err => console.error('Error saving to Google Sheet:', err));
}

function submitQuiz() {
    clearInterval(timerInterval);
    let score = 0;
    let wrongCount = 0;
    let skipCount = 0;
    const reviewContainer = document.getElementById('review-container');
    reviewContainer.innerHTML = '';

    activeQuizData.forEach((item, qIndex) => {
        const selected = document.querySelector(`input[name="q${qIndex}"]:checked`);
        const userVal = selected ? parseInt(selected.value) : -1;
        const isCorrect = userVal === item.answer;

        if (userVal === -1) {
            skipCount++;
        } else if (isCorrect) {
            score++;
        } else {
            wrongCount++;
        }

        const reviewCard = document.createElement('div');
        reviewCard.className = `review-card ${isCorrect ? 'correct' : 'wrong'}`;
        reviewCard.dataset.status = isCorrect ? 'correct' : 'wrong';
        const userText = userVal === -1 ? 'មិនបានជ្រើសរើស' : item.options[userVal];

        reviewCard.innerHTML = `
            <div style="font-weight: 600; margin-bottom: 8px;">${qIndex + 1}. ${item.question}</div>
            <div style="font-size: 0.94rem;">
                ចម្លើយរបស់អ្នក៖ <strong>${userText}</strong> ${isCorrect ? '✅' : '❌'}<br>
                ចម្លើយត្រឹមត្រូវ៖ <strong style="color: #15803d;">${item.options[item.answer]}</strong>
            </div>
            <div class="explanation"><strong>💡 ការពន្យល់៖</strong> ${item.explanation}</div>
        `;
        reviewContainer.appendChild(reviewCard);
    });

    const username = document.getElementById('username').value.trim();
    const percent = Math.round((score / activeQuizData.length) * 100);

    document.getElementById('result-name').innerText = username;
    document.getElementById('score-display').innerText = `${score} / ${activeQuizData.length}`;
    document.getElementById('score-percent').innerText = `សម្រេចបាន ${percent}%`;
    document.getElementById('stat-correct').innerText = score;
    document.getElementById('stat-wrong').innerText = wrongCount;
    document.getElementById('stat-skip').innerText = skipCount;
    
    let comment = 'ព្យាយាមរំលឹកមេរៀនបន្ថែមទៀត អ្នកអាចធ្វើបាន!';
    if (percent === 100) comment = 'អស្ចារ្យណាស់! អ្នកឆ្លើយត្រូវទាំងអស់! 🏆';
    else if (percent >= 80) comment = 'ពូកែណាស់! អ្នកត្រៀមខ្លួនបានយ៉ាងល្អ! 🌟';
    else if (percent >= 60) comment = 'ល្អណាស់! បន្តពង្រឹងចំណេះដឹងបន្ថែមទៀត។ 👍';
    document.getElementById('score-comment').innerText = comment;

    document.querySelectorAll('.filter-btn').forEach((b, idx) => {
        b.classList.toggle('active', idx === 0);
    });

    // ផ្ញើលទ្ធផលទៅរក្សាទុកក្នុង Google Sheets
    saveResultToGoogleSheet({
        name: username,
        exam: document.getElementById('exam-title-display').innerText,
        score: `${score} / ${activeQuizData.length}`,
        percent: `${percent}%`,
        correct: score,
        wrong: wrongCount,
        skip: skipCount
    });

    document.getElementById('quiz-section').classList.add('hidden');
    document.getElementById('result-section').classList.remove('hidden');
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

function filterReviews(type, btn) {
    document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');

    document.querySelectorAll('.review-card').forEach(card => {
        if (type === 'all') {
            card.style.display = 'block';
        } else {
            card.style.display = (card.dataset.status === type) ? 'block' : 'none';
        }
    });
}

function restartQuiz() {
    document.getElementById('result-section').classList.add('hidden');
    document.getElementById('login-section').classList.remove('hidden');
    backToCategories();
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

window.addEventListener('scroll', () => {
    const btn = document.getElementById('back-to-top');
    if (btn) {
        btn.style.display = window.scrollY > 400 ? 'flex' : 'none';
    }
});

function scrollToTop() {
    window.scrollTo({ top: 0, behavior: 'smooth' });
}
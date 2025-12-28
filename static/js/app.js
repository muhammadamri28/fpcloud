/* =================================
   LinguaLearn Global JS
================================= */

document.addEventListener("DOMContentLoaded", function () {
    console.log("LinguaLearn JS Loaded 🚀");
});

/* ===============================
   TEXT TO SPEECH
=============================== */
function speakText(text, lang = "en-US") {
    if (!("speechSynthesis" in window)) {
        alert("Text to Speech not supported!");
        return;
    }

    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = lang;
    utterance.rate = 0.9;
    speechSynthesis.speak(utterance);
}

/* ===============================
   FLASHCARD API
=============================== */
async function loadFlashcard() {
    const card = document.getElementById("flashcard");
    if (!card) return;

    card.innerHTML = "Loading...";

    try {
        const res = await fetch("/api/flashcard");
        const data = await res.json();

        card.innerHTML = `
            <div class="flashcard-word">${data.word}</div>
            <small class="text-muted">${data.translation}</small>
        `;

        card.onclick = () => speakText(data.word);
    } catch (err) {
        card.innerHTML = "Failed to load flashcard";
    }
}

/* ===============================
   QUIZ AJAX
=============================== */
async function submitQuiz(option, correctAnswer) {
    const options = document.querySelectorAll(".quiz-option");

    options.forEach(o => o.classList.remove("correct", "wrong"));

    if (option.innerText === correctAnswer) {
        option.classList.add("correct");

        await fetch("/quiz/submit", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ correct: true })
        });

        showToast("Correct! +10 points 🎉", "success");
    } else {
        option.classList.add("wrong");

        options.forEach(o => {
            if (o.innerText === correctAnswer) {
                o.classList.add("correct");
            }
        });

        showToast("Wrong answer ❌", "danger");
    }

    setTimeout(() => location.reload(), 1200);
}

/* ===============================
   SEARCH & FILTER VOCABULARY
=============================== */
function filterVocabulary() {
    const keyword = document.getElementById("searchVocab").value.toLowerCase();
    const rows = document.querySelectorAll(".vocab-item");

    rows.forEach(row => {
        const text = row.innerText.toLowerCase();
        row.style.display = text.includes(keyword) ? "" : "none";
    });
}

/* ===============================
   ACHIEVEMENT TOAST
=============================== */
function showToast(message, type = "primary") {
    const toastContainer = document.getElementById("toastContainer");
    if (!toastContainer) return;

    const toast = document.createElement("div");
    toast.className = `toast align-items-center text-bg-${type} border-0 show mb-2`;
    toast.innerHTML = `
        <div class="d-flex">
            <div class="toast-body">
                ${message}
            </div>
            <button type="button" class="btn-close btn-close-white me-2 m-auto"></button>
        </div>
    `;

    toastContainer.appendChild(toast);

    setTimeout(() => toast.remove(), 3000);
}

/* ===============================
   CONFIRM DELETE
=============================== */
function confirmDelete(url) {
    if (confirm("Are you sure you want to delete this data?")) {
        window.location.href = url;
    }
}

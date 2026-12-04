
// ==================================
// TA'LIM NAZORATI - SCRIPT
// ==================================

const tg = window.Telegram?.WebApp;

if (tg) {
    tg.ready();
    tg.expand();
}

let selectedLanguage = "uz";


// ==================================
// SAHIFALARNI ALMASHTIRISH
// ==================================

function showPage(pageId) {
    const pages = document.querySelectorAll(".page");

    pages.forEach(page => {
        page.classList.add("hidden");
    });

    const selectedPage = document.getElementById(pageId);

    if (selectedPage) {
        selectedPage.classList.remove("hidden");
        window.scrollTo(0, 0);
    }
}


// ==================================
// TIL TANLASH
// ==================================

function setLanguage(language) {
    selectedLanguage = language;

    document.documentElement.lang = language;

    showPage("register-page");

    const titles = {
        uz: "Universitet tizimiga kirish",
        ru: "Вход в университетскую систему",
        en: "University system login"
    };

    const title = document.querySelector("#register-page h2");

    if (title) {
        title.textContent = titles[language];
    }
}


// ==================================
// TELEGRAM FOYDALANUVCHISI
// ==================================

function getTelegramUser() {
    if (tg && tg.initDataUnsafe && tg.initDataUnsafe.user) {
        return tg.initDataUnsafe.user;
    }

    return null;
}


// ==================================
// RO'YXATDAN O'TISH
// ==================================

function registerStudent() {
    const fullName = document
        .getElementById("student-name")
        .value.trim();

    const studentNumber = document
        .getElementById("student-number")
        .value.trim();

    const code = document
        .getElementById("student-code")
        .value.trim();

    if (!fullName || !studentNumber || !code) {
        alert("Iltimos, barcha maydonlarni to'ldiring!");
        return;
    }

    const user = getTelegramUser();

    const data = {
        action: "register_student",
        full_name: fullName,
        student_number: studentNumber,
        code: code,
        language: selectedLanguage,
        telegram_id: user ? user.id : null
    };

    sendToBot(data);
}


// ==================================
// BOTGA MA'LUMOT YUBORISH
// ==================================

function sendToBot(data) {
    if (tg && tg.initData) {
        tg.sendData(JSON.stringify(data));
        return;
    }

    alert(
        "Mini App hozir oddiy brauzerda ochilgan.\n\n" +
        "Telegram botga ulash keyingi bosqichda bajariladi."
    );

    console.log("Yuboriladigan ma'lumot:", data);
}


// ==================================
// MUROJAAT YUBORISH
// ==================================

function sendAppeal() {
    const text = document
        .getElementById("appeal-text")
        .value.trim();

    if (!text) {
        alert("Murojaat matnini kiriting!");
        return;
    }

    const data = {
        action: "send_appeal",
        message: text
    };

    sendToBot(data);
}


// ==================================
// TAKLIF YUBORISH
// ==================================

function sendSuggestion() {
    const text = document
        .getElementById("suggestion-text")
        .value.trim();

    if (!text) {
        alert("Taklifingizni yozing!");
        return;
    }

    sendToBot({
        action: "send_suggestion",
        message: text
    });
}


// ==================================
// SHIKOYAT YUBORISH
// ==================================

function sendComplaint() {
    const text = document
        .getElementById("complaint-text")
        .value.trim();

    if (!text) {
        alert("Shikoyat matnini kiriting!");
        return;
    }

    sendToBot({
        action: "send_complaint",
        message: text
    });
}


// ==================================
// SANA ALMASHTIRISH
// ==================================

let scheduleDate = new Date();

function updateScheduleDate() {
    const element = document.getElementById("schedule-date");

    if (!element) return;

    element.textContent = scheduleDate.toLocaleDateString(
        "uz-UZ",
        {
            day: "2-digit",
            month: "long",
            year: "numeric"
        }
    );
}

function changeScheduleDate(direction) {
    scheduleDate.setDate(
        scheduleDate.getDate() + direction
    );

    updateScheduleDate();
}


// ==================================
// SANA TUGMALARI
// ==================================

document.addEventListener("DOMContentLoaded", function () {
    const dateButtons = document.querySelectorAll(".date-box button");

    if (dateButtons.length >= 2) {
        dateButtons[0].addEventListener("click", function () {
            changeScheduleDate(-1);
        });

        dateButtons[1].addEventListener("click", function () {
            changeScheduleDate(1);
        });
    }

    updateScheduleDate();
});


// ==================================
// BOSHLANG'ICH HOLAT
// ==================================

showPage("welcome-page");

console.log("TA'LIM NAZORATI MINI APP TAYYOR!");

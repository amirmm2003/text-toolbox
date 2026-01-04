const textInput = document.getElementById('mainInput');
const wordCountDisplay = document.getElementById('wordCount');
const charCountDisplay = document.getElementById('charCount');

// ۱. لود کردن متن از حافظه هنگام باز شدن برنامه
window.onload = function() {
    const savedData = localStorage.getItem('user_text_project');
    if (savedData) {
        textInput.value = savedData;
        updateStats();
    }
};

// ۲. تابع بروزرسانی آمار کلمات و حروف
textInput.addEventListener('input', updateStats);

function updateStats() {
    const text = textInput.value.trim();
    // شمارش کلمات با جدا کردن فاصله‌ها
    const words = text === "" ? 0 : text.split(/\s+/).length;
    wordCountDisplay.innerText = words;
    charCountDisplay.innerText = textInput.value.length;
}

// ۳. حذف فاصله‌های اضافی (فقط یک فاصله بین کلمات باقی می‌ماند)
function removeExtraSpaces() {
    let currentText = textInput.value;
    textInput.value = currentText.replace(/\s+/g, ' ').trim();
    updateStats();
}

// ۴. برعکس کردن متن (یک ویژگی جالب برای نمایش توانایی کار با رشته‌ها)
function reverseText() {
    textInput.value = textInput.value.split("").reverse().join("");
    updateStats();
}

// ۵. پاک کردن محیط کار
function clearText() {
    if (confirm("آیا متن پاک شود؟")) {
        textInput.value = "";
        updateStats();
        localStorage.removeItem('user_text_project');
    }
}

// ۶. ذخیره دائمی در مرورگر
function saveToLocal() {
    localStorage.setItem('user_text_project', textInput.value);
    const status = document.getElementById('saveStatus');
    status.innerText = "متن شما در حافظه محلی ذخیره شد. 📁";
    setTimeout(() => status.innerText = "", 3000);
}
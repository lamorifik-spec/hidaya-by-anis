const ayahText = document.getElementById("ayah");
const surahInfo = document.getElementById("surahInfo");
const meaningText = document.getElementById("meaning");
const btn = document.getElementById("newAyah");

const API = "https://api.alquran.cloud/v1/ayah/random/ar";

// 🔄 جلب آية
async function loadAyah() {
    try {
        ayahText.textContent = "جاري التحميل...";

        const res = await fetch(API + "?t=" + Date.now());
        const data = await res.json();

        const ayah = data.data.text;
        const surah = data.data.surah.name;
        const number = data.data.numberInSurah;

        ayahText.textContent = ayah;

        surahInfo.textContent =
            "السورة: " + surah + " | رقم الآية: " + number;

        meaningText.textContent =
            "هذه آية من القرآن الكريم تحمل هداية ورحمة وتذكير بالله.";

    } catch (err) {
        ayahText.textContent = "خطأ في جلب الآية";
        surahInfo.textContent = "-";
        meaningText.textContent = "-";
    }
}

// أول تشغيل
loadAyah();

// زر تغيير الآية
btn.addEventListener("click", loadAyah);
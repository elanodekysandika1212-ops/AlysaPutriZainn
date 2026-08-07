// ISI KODE RAHASIANYA DI SINI (Contoh: 1234)
const SECRET_CODE = "1234"; 

const inputs = document.querySelectorAll('.code-input');
const unlockBtn = document.getElementById('unlock-btn');
const gateContainer = document.getElementById('gate-container');
const mainContent = document.getElementById('main-content');
const errorMsg = document.getElementById('error-msg');
const bgMusic = document.getElementById('bg-music');

// Auto focus input berikutnya saat mengetik
inputs.forEach((input, index) => {
    input.addEventListener('input', () => {
        if (input.value.length === 1 && index < inputs.length - 1) {
            inputs[index + 1].focus();
        }
    });
});

// Verifikasi Kode Rahasia
unlockBtn.addEventListener('click', () => {
    let enteredCode = "";
    inputs.forEach(input => enteredCode += input.value);

    if (enteredCode === SECRET_CODE) {
        gateContainer.classList.add('hidden');
        mainContent.classList.remove('hidden');
        
        // Memutar musik otomatis setelah interaksi tombol klik masuk
        bgMusic.play().catch(error => {
            console.log("Autoplay dicegah oleh browser, musik akan berjalan setelah interaksi berikutnya.");
        });
    } else {
        errorMsg.innerText = "Kode salah! Coba ingat-ingat lagi hari jadian atau tanggal lahirnya 😉";
        inputs.forEach(input => input.value = "");
        inputs[0].focus();
    }
});

// Efek Membuka Surat dalam Botol
const bottleTrigger = document.getElementById('bottle-trigger');
const secretLetter = document.getElementById('secret-letter');

bottleTrigger.addEventListener('click', () => {
    secretLetter.classList.toggle('hidden');
    bottleTrigger.style.display = 'none';
});

// Efek Meniup Lilin
const blowBtn = document.getElementById('blow-btn');
const candles = document.querySelectorAll('.candle');

blowBtn.addEventListener('click', () => {
    candles.forEach(candle => {
        candle.innerText = "💨"; // Mengubah lilin menyala jadi asap/padam
    });
    blowBtn.innerText = "Wishes Sent! 🤍";
    blowBtn.style.background = "#94a3b8";
    blowBtn.disabled = true;
    alert("Semoga semua harapanmu dikabulkan! ✨");
});

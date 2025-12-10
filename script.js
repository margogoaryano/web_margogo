// Animasi fade-in card
document.addEventListener("DOMContentLoaded", function () {
    const card = document.querySelector(".card");
    card.style.opacity = "0";
    card.style.transform = "translateY(20px)";

    setTimeout(() => {
        card.style.transition = "0.8s";
        card.style.opacity = "1";
        card.style.transform = "translateY(0)";
    }, 200);
});

// Tombol hover efek
const buttons = document.querySelectorAll(".btn");

buttons.forEach(btn => {
    btn.addEventListener("mouseenter", () => {
        btn.style.transform = "scale(1.10)";
        btn.style.transition = "0.25s";
    });

    btn.addEventListener("mouseleave", () => {
        btn.style.transform = "scale(1)";
    });
});

// Jam real-time
function tampilkanWaktu() {
    const t = new Date();
    const w = document.getElementById("waktu");

    const jam = t.getHours().toString().padStart(2, "0");
    const menit = t.getMinutes().toString().padStart(2, "0");
    const detik = t.getSeconds().toString().padStart(2, "0");

    w.textContent = `Waktu sekarang: ${jam}:${menit}:${detik}`;
}

setInterval(tampilkanWaktu, 1000);

// Popup sambutan
window.onload = function () {
    alert("Selamat datang di Web Biodata Margogo Aryano!");
};

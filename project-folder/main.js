// Hisoblash funksiyasi
function hisobla() {
  // Jadvaldagi har bir qatorni olish
  const qatorlar = document.querySelectorAll("tbody tr");

  // Har bir ishchi uchun alohida hisoblash
  qatorlar.forEach(qator => {
    const inputlar = qator.querySelectorAll("input"); // har kunlik soatlar
    let jami = 0;

    // Har bir kun uchun soatlarni yig‘ish
    inputlar.forEach(input => {
      jami += Number(input.value) || 0; // bo‘sh joy 0 deb olinadi
    });

    // “Jami (soat)” ustunini yangilash
    qator.querySelector(".total").textContent = jami;
  });

  // Yakuniy xabar
  alert("Hisoblash yakunlandi ✅");
}

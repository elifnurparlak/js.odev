
// Sayfa tamamen yüklendikten sonra çalıştır
document.addEventListener("DOMContentLoaded", function() {
  
  // Kullanıcıdan isim alma (prompt)
  let userName = prompt("Lütfen adınızı giriniz:");
  
  // Eğer boş bırakılırsa "Ziyaretçi" yaz
  if (!userName || userName.trim() === "") {
    userName = "Ziyaretçi";
  }

  // İsmi ekrana yazdır
  document.getElementById("myName").textContent = userName;

document.getElementById("container").style.display = "block";

// Saat ve tarih gösterme fonksiyonu
function showTime() {
    let date = new Date();
    let hours = date.getHours().toString().padStart(2, "0");
    let minutes = date.getMinutes().toString().padStart(2, "0");
    let seconds = date.getSeconds().toString().padStart(2, "0");

    // String(...) sayıyı string’e çevirir.
    // padStart(2,'0') → eğer string uzunluğu 2’den küçükse başına ‘0’ ekler. (05 gibi)

    // Gün isimleri Türkçe
    let days = ["Pazar", "Pazartesi", "Salı", "Çarşamba", "Perşembe", "Cuma", "Cumartesi"];
    let dayName = days[date.getDay()]; // index vererek tek tek yazdırmaya yaradı

    // myClock alanına yazdırma
    document.getElementById("myClock").textContent = `${hours}:${minutes}:${seconds} ${dayName}`;
}

// Sayfa açıldığında ve her saniyede bir güncelle
showTime();
setInterval(showTime, 1000);
});
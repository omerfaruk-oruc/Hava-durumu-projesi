const api = new Api();
const ui = new UI();
const Storage = new storage();

let addedCities = []; // 👈 global hale getirildi

eventListeners();

function eventListeners() {
    document.addEventListener("DOMContentLoaded", async () => {
        const weather = await api.getweather();
        if (weather) {
            ui.showWeather(weather.temp, weather.wind, weather.date, weather.feelslike, weather.name, weather.icon);


let [hour, minute] = weather.date.split(" ")[1].split(":").map(Number); // "2025-05-10 23:46" formatında saat bilgisi

let simulatedTime = new Date();
simulatedTime.setHours(hour);
simulatedTime.setMinutes(minute);
simulatedTime.setSeconds(0);

const updateClock = () => {
    // ✅ Her dakikada bir artır
    simulatedTime.setMinutes(simulatedTime.getMinutes() + 1); // Dakikayı 1 artırıyoruz
    const formatted = simulatedTime.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' });
    document.getElementById("saat").textContent = formatted;
}

// Sayfa yüklendiğinde hemen başlasın
updateClock();
// 60 saniyede bir saati 1 dakika artır
setInterval(updateClock, 60000); 


        }
        // ✅ localStorage'daki şehirleri getir
        const savedCities = storage.getallweatherdata();
        savedCities.forEach(async city => {
            const weatherData = await api.getweather(city);
            if (weatherData) {
                ui.createCityCard(weatherData); // kartı oluştur
            }
        });

        // karart fonksiyonunu çalıştırmak için tetikleyici (örneğin bir butona bağla)
        const addCityBtn = document.getElementById("AddCityBtn");
        if (addCityBtn) {
            addCityBtn.addEventListener("click", () => {
                ui.karart(); // şehir seçme popup'ı açılır

            });
        }


        window.karart = () => ui.karart();

    });

    setInterval(() => {
        const now = new Date();
        const time = now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
        const hour = now.getHours();
      
        if (hour >= 18 || hour < 5) {
            document.body.style.backgroundColor = "#191970";

            const nav = document.getElementById("nav");
            const links = nav.querySelectorAll("ul li a");

            links.forEach(link => {
                link.style.color = "#ffffff";
            });
        } else {
           
        }
    }, 1000);
}


function addShortcut(cityName) {
    const shortcutContainer = document.getElementById("shortcutButtons");

    if (addedCities.includes(cityName)) return;
    addedCities.push(cityName);

    // Ana buton
    const button = document.createElement("button");
    button.className = "cityName";
    button.textContent = cityName;

    // Badge (kaldırmak için "x")
    const badge = document.createElement("span");
    badge.className = "badge";
    badge.textContent = "x";

    // Badge'e tıklanırsa sadece o shortcut silinsin
    badge.addEventListener("click", (e) => {
        e.stopPropagation(); // butonun click olayını engelle



        const isSure = confirm(`"${cityName}" şehrini kaldırmak istediğinize emin misiniz?`);
        if (!isSure) return; // kullanıcı vazgeçerse işlem iptal


        button.remove(); // DOM'dan sil

        addedCities = addedCities.filter(city => city !== cityName); // geçici diziden çıkar
        storage.removecity(cityName); // ✅ localStorage'dan çıkar
    });

    // Butona tıklanırsa city card gelsin
    button.addEventListener("click", async () => {
        const weather = await api.getweather(cityName);
        if (weather) {
            ui.createCityCard(weather);
        }
    });

    button.appendChild(badge);
    shortcutContainer.appendChild(button);
}

function clearallweatherdata() {
    if (confirm("Tüm şehir verilerini silmek istediğinize emin misiniz?")) {
        localStorage.removeItem("weather");
        alert("Tüm şehir verileri silindi.");
    } else {
        alert("İşlem iptal edildi.");
    }
}
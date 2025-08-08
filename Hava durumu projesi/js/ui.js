class UI {
    constructor() {
        this.gosterge = document.getElementById("gosterge");
        this.ruzgarhizi = document.getElementById("Ruzgarhızı");
        this.hissedilensıcak = document.getElementById("hissedilensıcak");
        this.location = document.getElementById("location");
        this.icon = document.getElementById("Fotoğraf");
    }

    showWeather(temp, wind, date, feelslike, name, icon) {
        this.icon.innerHTML = `
        <img src="https:${icon}" alt="Weather Icon" style="width:90px;">
        `
        this.gosterge.innerHTML = `<h1>${temp}°C</h1>
      <span> ${date}</span>
        `;

        this.ruzgarhizi.innerHTML = `
        <h4>Rüzgar Hızı</h4>
        <span>${wind} km/h</span>  `;

        this.hissedilensıcak.innerHTML = `
             <h4>Hissedilen</h4>
                    <span>${feelslike}</span>
    
        `;
        this.location.innerHTML = `
        <h3> ${name}</h3>
        `;

    }

    karart() {
        // İlk tıklamadan sonra tekrar çalışsın diye once kaldırıldı
        // document.addEventListener("click", function () { ... }, { once: true });
        const self = this;
        const content = document.getElementById("content");
        content.style.filter = "blur(25px)";
        let overlayy = document.getElementById("overlay");
        if (overlayy) {
            overlayy.style.display = "flex";
            return; // tekrar ekleme yapma
        }
        let overlay = document.createElement("div");
        overlay.id = "overlay";

        overlay.innerHTML = `
            <div id="overlayAddcity">
                <div id="Sehirselect">
                    <p>Şehir Seç</p>
                    <select id="city-select"> 
                        <option disabled selected>-- Başkent Seçiniz --</option>
                        <optgroup label="Europe">
                            <option>London</option>
                            <option>Paris</option>
                            <option>Berlin</option>
                            <option>Rome</option>
                            <option>Madrid</option>
                            <option>Amsterdam</option>
                            <option>Athens</option>
                            <option>Stockholm</option>
                            <option>Oslo</option>
                            <option>Warsaw</option>
                        </optgroup>
                        <optgroup label="North America">
                            <option>Washington, D.C.</option>
                            <option>Ottawa</option>
                            <option>Mexico City</option>
                            <option>Havana</option>
                            <option>Kingston</option>
                        </optgroup>
                        <optgroup label="Asia">
                            <option>Beijing</option>
                            <option>Tokyo</option>
                            <option>Seoul</option>
                            <option>New Delhi</option>
                            <option>Riyadh</option>
                            <option>Dubai</option>        
                            <option>Jakarta</option>
                            <option>Bangkok</option>
                            <option>Tehran</option>
                            <option>Ankara</option>                            
                            <option>Islamabad</option>
                        </optgroup>
                        <optgroup label="Africa">
                            <option>Cairo</option>
                            <option>Pretoria</option>
                            <option>Abuja</option>
                            <option>Nairobi</option>
                            <option>Addis Ababa</option>
                            <option>Accra</option>
                            <option>Rabat</option>
                        </optgroup>
                        <optgroup label="South America">
                            <option>Brasília</option>
                            <option>Buenos Aires</option>
                            <option>Santiago</option>
                            <option>Bogotá</option>
                            <option>Lima</option>
                            <option>Caracas</option>
                        </optgroup>
                        <optgroup label="Oceania">
                            <option>Canberra</option>
                            <option>Wellington</option>
                            <option>Port Moresby</option>
                            <option>Suva</option>
                        </optgroup>
                    </select>
    
                    <button id="SecBtn">Şehir Seç</button>
                    <button id="kapatBtn">Kapat</button>
                     <div id="shortcutButtons" style="margin-top: 10px; display: flex; flex-wrap: wrap; gap: 10px;"></div>
                </div>
    
                <div style="margin-top: 20px;">
               
                    <button id="shortcutAddBtn">Şehir Ekle</button>
                    <button id="clearStorageBtn">Şehirleri Temizle</button>
                    
                </div>
            </div>
        `;


        document.body.appendChild(overlay);

        const savedCities = storage.getallweatherdata();
        savedCities.forEach(city => {
            addShortcut(city);
        });



        document.getElementById("kapatBtn").addEventListener("click", function () {
            content.style.filter = "none";
            overlay.style.display = "none";

        });

        document.getElementById("SecBtn").addEventListener("click", async function () {
            const selectedCity = document.getElementById("city-select").value;

            if (selectedCity && selectedCity !== "-- Select a capital city --") {
                const weather = await api.getweather(selectedCity);
                if (weather) {
                    self.createCityCard(weather);
                    addShortcut(selectedCity);




                }

                content.style.filter = "none";
                overlay.style.display = "none";

            }
        });

        document.getElementById("shortcutAddBtn").addEventListener("click", function () {
            const shortcutPopup = document.createElement("div");
            shortcutPopup.className = "Kisayol";

            shortcutPopup.innerHTML = `
                <p>Hızlı Ekleme için Şehir Seç</p>
                <select id="popup-city-select">
                    <option disabled selected>-- Şehir seç --</option>
                  <optgroup label="Europe">
                            <option>London</option>
                            <option>Paris</option>
                            <option>Berlin</option>
                            <option>Rome</option>
                            <option>Madrid</option>
                            <option>Amsterdam</option>
                            <option>Athens</option>
                            <option>Stockholm</option>
                            <option>Oslo</option>
                            <option>Warsaw</option>
                        </optgroup>
                        <optgroup label="North America">
                            <option>Washington, D.C.</option>
                            <option>Ottawa</option>
                            <option>Mexico City</option>
                            <option>Havana</option>
                            <option>Kingston</option>
                        </optgroup>
                        <optgroup label="Asia">
                            <option>Beijing</option>
                            <option>Tokyo</option>
                            <option>Seoul</option>
                            <option>New Delhi</option>
                            <option>Riyadh</option>                                  
                            <option>Jakarta</option>
                            <option>Bangkok</option>
                            <option>Tehran</option>
                            <option>Ankara</option>
                            <option>Istanbul</option>
                            <option>Sinop</option>
                            <option>Islamabad</option>
                        </optgroup>
                        <optgroup label="Africa">
                            <option>Cairo</option>
                            <option>Pretoria</option>
                            <option>Abuja</option>
                            <option>Nairobi</option>
                            <option>Addis Ababa</option>
                            <option>Accra</option>
                            <option>Rabat</option>
                        </optgroup>
                        <optgroup label="South America">
                            <option>Brasília</option>
                            <option>Buenos Aires</option>
                            <option>Santiago</option>
                            <option>Bogotá</option>
                            <option>Lima</option>
                            <option>Caracas</option>
                        </optgroup>
                        <optgroup label="Oceania">
                            <option>Canberra</option>
                            <option>Wellington</option>
                            <option>Port Moresby</option>
                            <option>Suva</option>
                        </optgroup>
                </select>
                <br><br>
                <button id="popup-ekle-btn">Ekle</button>
                <button id="popup-iptal-btn">İptal</button>
            `;

            document.body.appendChild(shortcutPopup);

            document.getElementById("popup-ekle-btn").addEventListener("click", () => {
                const selected = document.getElementById("popup-city-select").value;
                if (selected && selected !== "-- Şehir seç --") {
                    addShortcut(selected);
                    shortcutPopup.remove();
                    storage.weathersavethestorage(selected);

                }
            });

            document.getElementById("popup-iptal-btn").addEventListener("click", () => {
                shortcutPopup.remove();
            });
        });
        setTimeout(() => {
            const clearBtn = document.getElementById("clearStorageBtn");
            if (clearBtn) {
                clearBtn.addEventListener("click", function () {
                    storage.clearallweatherdata(); // Burada console.log ile test de edebilirsin
                    console.log("veriler silindi")
                    document.getElementById("shortcutButtons").innerHTML = ""; // görsel olarak temizle
                });
            }
        }, 0);
    }


    createCityCard(weatherData) {
        const container = document.getElementById("havadurumu");

        const card = document.createElement("div");
        card.classList.add("genel");

        card.innerHTML = `
            <span class="close-btn" title="Kaldır">×</span>
            <div class="Fotoğraf">
                <img src="https:${weatherData.icon}" alt="Hava" style="width: 100px;">
            </div>
            <div class="gosterge">
                <h1 class="gh1" style="font-size: 3.5rem; color: #222; margin: 0.4rem 0; font-weight: 700;">${weatherData.temp}°C</h1>
                <span id="saat">${weatherData.date}</span>
            </div>
            <div class="detaylar">
                <div id="hissedilensıcak">
                    <h4>Hissedilen</h4>
                    <span>${weatherData.feelslike}</span>
                </div>
                <div id="Ruzgarhızı">
                    <h4>Rüzgar Hızı</h4>
                    <span>${weatherData.wind}</span>
                </div>
            </div>
            <div class="location">
                <h3>${weatherData.name}</h3>
            </div>
        `;

        card.querySelector(".close-btn").addEventListener("click", () => {
            card.remove();
        });

        container.appendChild(card);
    }



}
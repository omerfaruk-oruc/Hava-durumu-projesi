class storage {
    static getallweatherdata() {
        let weather;

        if (localStorage.getItem("weather") === null) {
            weather = [];
        }
        else {
            weather = JSON.parse(localStorage.getItem("weather"))
        }
        return weather;
    }
    static weathersavethestorage(countryname) {
        let weather = this.getallweatherdata();
        if (weather.indexOf(countryname) === -1) {
            weather.push(countryname);
        }
        localStorage.setItem("weather", JSON.stringify(weather));
    }
    static clearallweatherdata() {
        const confirmed = confirm("Tüm kayıtlı şehirleri silmek istediğinize emin misiniz?");
        if (confirmed) {
            localStorage.removeItem("weather");
            alert("Tüm kayıtlı şehirler silindi.");
        } else {
            alert("İşlem iptal edildi.");
        }
    }
    static removecity(cityName) {
        let weather = this.getallweatherdata();
        weather = weather.filter(c => c !== cityName);
        localStorage.setItem("weather", JSON.stringify(weather));
    }
}
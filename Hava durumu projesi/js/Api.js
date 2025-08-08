class Api {
    constructor() {
        this.baseurl = "YOUR_APİ_KEY_HERE";
    }

    async getweather(city) {
        const url = `${this.baseurl}&q=${city}&aqi=no`;
        
        return await fetch(url)
            .then(response => response.json())
            .then(data => {
              
                return {
                    temp: data.current.temp_c,
                    wind: data.current.wind_kph,
                    date: data.location.localtime,
                    feelslike: data.current.feelslike_c,
                    name: data.location.name,
                    icon: data.current.condition.icon
                };
            })
            .catch(err => console.error(err));
    }
}


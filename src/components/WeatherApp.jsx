import sunny from '../assets/images/sunny.png'
import snowy from '../assets/images/snowy.png'
import rainy from '../assets/images/rainy.png'
import cloudy from '../assets/images/cloudy.png'
import loadingGif from '../assets/images/loading.gif'
import { useEffect, useState } from 'react'

const WeatherApp = () => {


    
    const [data, setData] = useState({})
    const [location, setLocation] = useState('')
    const [loading, setLoading] = useState(false)

    useEffect(() => {
    const fetchDefaultWeather = async () => {
        setLoading(true)
        const defaultLocation = 'New York';
        const api_key = '9d8ef0fb5834b00b1ee922a99da16668';
        const url = `https://api.openweathermap.org/data/2.5/weather?q=${defaultLocation}&appid=${api_key}`;
        const res = await fetch(url);
        const defaultData = await res.json();
        setData(defaultData);
        setLoading(false)
    }


    fetchDefaultWeather()
}, [ ])




   
    const handleInputChange = (e) => {
        setLocation(e.target.value)
    }

    

    const handleKeyDown = (e) => {
        if(e.key === 'Enter'){
            search();
        }
    }











    const api_key = '9d8ef0fb5834b00b1ee922a99da16668'
    const search = async() => {
        if(location.trim() !== '') {
            setLoading(true);
            try {
                const url = `https://api.openweathermap.org/data/2.5/weather?q=${location}&appid=${api_key}`
                const response = await fetch(url)
                const searchData = await response.json()
                if(searchData.cod !== 200){
                    setData({notFound: true})
                } else {
                    setData(searchData)
                    setLocation('')
                }
            } catch (error) {
                setData({notFound: true})
            }
            setLoading(false);
        }
    }  






    const weatherImages = {
        Clear: sunny,
        Clouds: cloudy,
        Rain: rainy,
        Snow: snowy,
        Haze: cloudy,
        Mist: cloudy,
    }

    const weatherImage = data.weather ? weatherImages[data.weather[0].main] : sunny;


    const backgroundImages = {
        Clear: 'linear-gradient(to right, #f3b87c, #fcd283)',
        Clouds: 'linear-gradient(to right, #87ceeb, #6495ed)',
        Rain: 'linear-gradient(to right, #3498db, #2ecc71, #1abc9c, #16a085)',
        Snow: 'linear-gradient(to right, #bfd2f5, #f7f7f7, #ffffff)',
        Haze: 'linear-gradient(to right, #969696, #333333, #666666)',
        Mist: 'linear-gradient(to ri ght, #c5c3c5, #959595, #808080)',
}



    const backgroundImage = data.weather ? backgroundImages[data.weather[0].main] : 'linear-gradient(to right, #f3b87c, #fcd283)';


    const currentDate = new Date()
    const daysOfWeek = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday']
    const monthsOfYear = [
    "January","February","March","April","May","June",
    "July","August","September","October","November","December",
    ];
    
    const dayOfWeek = daysOfWeek[currentDate.getDay()]
    const monthOfYear = monthsOfYear[currentDate.getMonth()]
    const dayOfMonth = currentDate.getDate()
    const formatedDate = `${dayOfWeek}, ${dayOfMonth} ${monthOfYear}`
    
  return (
    <div className="container" style={{ backgroundImage }}>
        <div className="weather-app" style={{ backgroundImage: backgroundImage && backgroundImage.replace ? backgroundImage.replace('to right', 'to top') : null }}>



            <div className="search">
                <div className="search-top">
                    <i className="fa-solid fa-location-dot"></i>
                    <div className="location">{data.name}</div>
                </div>
 

                <div className="search-bar">
                    <input type="text" placeholder="Enter Location" value={location} onChange={handleInputChange}  onKeyDown={handleKeyDown}/>
                    <i className="fa-solid fa-magnifying-glass" onClick={search}></i>
                </div>


            </div>
            {loading? (<img className='loader' src={loadingGif} alt='loading'/>) : data.notFound ? <div className='not-found'>Not Found 😞</div> : 
            <><div className="weather">
                <img src={weatherImage} alt={data.weather ? data.weather[0].main : 'Weather'} style={{ width: '300px', height: '200px' }} />
                <div className="weather-type">{data.weather ? data.weather[0].main : null}</div>
                <div className="temp">{data.main ? `${(data.main.temp - 273.15).toFixed(1)}°C` : null}</div>
                <div className="weather-date">
                    <p>{formatedDate}</p>
                    {/* <p>{new Date().toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' })}</p> */}
                </div>

                <div className="weather-data">
                    <div className="humidity">
                        <div className="data-name">
                            Humidity
                        </div>
                        <i className="fa-solid fa-droplet"></i>
                        <div className="data">{data.main ? `${data.main.humidity}%` : null}</div>
                    </div>
                    <div className="wind">
                        <div className="data-name">
                            Wind Speed
                        </div>
                        <i className="fa-solid fa-wind"></i>
                        <div className="data">{data.wind ? `${data.wind.speed} km/h` : null}</div>
                    </div>  
                </div>
            </div>
            </>
            
            }


            

        </div>
    </div>
  )
}
 
export default WeatherApp

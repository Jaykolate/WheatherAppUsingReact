import TextField from '@mui/material/TextField';
import Button from '@mui/material/Button';
import './SearchBox.css';
import { useState } from 'react';
export default function SearchBox({ updateInfo}) {
    let [city ,setCity] = useState("");
    let [error,setError]= useState(false);
    const API_URL = "https://api.openweathermap.org/data/2.5/weather";
   

    const API_KEY ="9a2d5235ae88d37b172c11aaa2b1af55"

    let getWeatherInfo =async() =>{
         try{
          let response = await fetch(`${API_URL}?q=${city}&appid=${API_KEY}&units=metric`);
         let jsonresponse=  await response.json();
         let result={
            City:jsonresponse.name,
            temp:jsonresponse.main.temp,
            tempMin:jsonresponse.main.temp_min,
            tempMax:jsonresponse.main.temp_max,
            humidity:jsonresponse.main.humidity,
            pressure:jsonresponse.main.pressure,
            feelsLike:jsonresponse.main.feels_like,
            weather:jsonresponse.weather[0].description,
         };
         return result;
    }catch(err){
        
       throw err;
    }
};


    let handelchange =(event)=>{

        setCity(event.target.value);
    }

    let handlesubmit = async(event)=>{
        try{
        event.preventDefault();
        console.log("form submitted",city);
        setCity("");
        let ingo = await getWeatherInfo();
        updateInfo(ingo);
        }catch(err){
            setError(true);
            console.log("error in form submit",err);
        }
    }
    return(
        <div className="search-box">
           
            <form onSubmit={handlesubmit}>
            <TextField className='text' id="City" label="City Name" variant="outlined" required value={city} onChange={handelchange}/>
            <Button className="btn" variant="contained"  type="submit" sx={{ ml: 1 , height: "52px" }}>
             Search
            </Button>
            {error && <p style={{color:"red"}} className="error-msg">Could not fetch weather data. Please try again.</p>}
            </form>
        </div>
    );

}


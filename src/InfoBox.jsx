import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import CardMedia from '@mui/material/CardMedia';
import Typography from '@mui/material/Typography';
import './InfoBox.css';
import ThunderstormIcon from '@mui/icons-material/Thunderstorm';
import AcUnitIcon from '@mui/icons-material/AcUnit';
import SunnyIcon from '@mui/icons-material/Sunny';


export default function InfoBox({info}) {
      const IMG_URL = "https://images.unsplash.com/photo-1641970304221-48dc92c14daf?q=80&w=1974&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D";
        
      const HOT_URL ="https://images.unsplash.com/photo-1541119638723-c51cbe2262aa?q=80&w=1173&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D";
      const COLD_URL ="https://images.unsplash.com/photo-1668531387310-9c3c2f272d52?q=80&w=2070&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D";
      const RAIN_URL ="https://images.unsplash.com/photo-1438449805896-28a666819a20?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D";

      return(
        <div className="container">
        <div className="info-box">
           
            <Card sx={{ maxWidth: 345, borderRadius: "16px",
  boxShadow: "0 10px 30px rgba(0,0,0,0.2)" }}>
            <CardMedia
        sx={{ height: 140 }}
        image= {info.humidity>80 ? RAIN_URL : info.temp>15 ? HOT_URL : info.temp<10 ? COLD_URL : IMG_URL}
        title="green iguana"
      />
      <CardContent>
        <Typography gutterBottom variant="h5" component="div" sx={{ display: "flex", alignItems: "center", gap: 1 }}>
            {info.City}{info.humidity > 80 ? <ThunderstormIcon /> 
            : info.temp > 15 ? <SunnyIcon /> 
            : info.temp < 10 ? <AcUnitIcon /> 
            : <SunnyIcon />}

        </Typography>
        <Typography variant="body2" sx={{ color: 'text.secondary' }}>
            Temperature: {info.temp} °C<br/>
            Min Temperature: {info.tempMin} °C<br/>
            Max Temperature: {info.tempMax} °C<br/>
            Humidity: {info.humidity} %<br/>
            Pressure: {info.pressure} hPa<br/>
            Feels Like: {info.feelsLike} °C<br/>
            Weather: {info.weather}<br/>
        </Typography>
      </CardContent>
     
    </Card>

        </div>
        </div>
      )
}
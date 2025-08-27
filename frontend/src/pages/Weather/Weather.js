import './Weather.css';
import axios from 'axios';
import { useEffect, useState } from 'react';
import Card from 'react-bootstrap/Card';
import Container from 'react-bootstrap/Container';
import Row from 'react-bootstrap/Row';
import Col from 'react-bootstrap/Col';
import Button from 'react-bootstrap/Button';
import Spinner from 'react-bootstrap/Spinner';

function Weather() {
  const [weatherData, setWeatherData] = useState([]);
  const [city, setCity] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState();

  const unitTypeSymbol = {
    'imperial': '°F',
    'metric': '°C',
    '': 'K',
  };

  const unitType = 'imperial';
  const apiKey = 'dff6728bc71e4239fb5a09a0503e5381';

  // 📍 Get weather for current location on load
  useEffect(() => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        async (position) => {
          const { latitude, longitude } = position.coords;
          await getWeatherByCoordinates(latitude, longitude);
        },
        (err) => {
          console.error("Geolocation error:", err);
        }
      );
    }
  }, []);

  // 📦 Get weather by coordinates
  async function getWeatherByCoordinates(lat, lon) {
    try {
      setError();
      setWeatherData([]);
      setLoading(true);

      // Get city name from reverse geocoding
      const geoResp = await axios.get(
        `https://api.openweathermap.org/geo/1.0/reverse?lat=${lat}&lon=${lon}&limit=1&appid=${apiKey}`
      );

      if (geoResp.data && geoResp.data.length > 0) {
        setCity(geoResp.data[0].name);
      }

      // Get weather data
      const weatherResp = await axios.get(
        `https://api.openweathermap.org/data/2.5/forecast?lat=${lat}&lon=${lon}&appid=${apiKey}&units=${unitType}`
      );
      setWeatherData(weatherResp.data.list);
    } catch (e) {
      console.error("Error getting weather:", e);
      setError(e);
    } finally {
      setLoading(false);
    }
  }

  // 🔍 Get weather by city name
  async function getWeatherData() {
    try {
      setError();
      setWeatherData([]);
      setLoading(true);

      let resp = await axios.get(
        `http://api.openweathermap.org/geo/1.0/direct?q=${city}&limit=1&appid=${apiKey}`
      );

      if (!resp.data || resp.data.length === 0) {
        throw new Error('City not found');
      }

      const lat = resp.data[0].lat;
      const long = resp.data[0].lon;

      await getWeatherByCoordinates(lat, long);
    } catch (e) {
      console.error("Error fetching city weather:", e);
      setError(e);
    }
  }

  return (
    <>
    <div className="weather-page">
     
      {loading ? (
        <div className='spinner-wrapper'>
          <Spinner animation="border" role="status">
            <span className="visually-hidden">Loading...</span>
          </Spinner>
        </div>
      ) : (
        <div className="weather-content">
        <Container>
          <Row className="d-flex">
            <div className='text-center mt-5'>
              <div className="search-row">
              <input
                placeholder="Enter a city"
                onChange={(e) => setCity(e.target.value)}
              />
             <Button onClick={getWeatherData} variant="primary">Submit</Button>
</div>
              {error ? (
                <div className='text-danger mt-2'>
                  Can't find city or fetch data.
                </div>
              ) : city && (
                <h3 className='mt-3'>Weather in {city}</h3>
              )}
            </div>
            
            

            {weatherData.map((item, index) => (
              <Col sm={4} className="mt-3" key={index}>
                <Card className="p-3 shadow border-0 mt-3 rounded">
                  <div className='d-flex justify-content-between'>
                    <div>{item.dt_txt}</div>
                    <div>
                      Current: {item.main.temp} {unitTypeSymbol[unitType]}
                    </div>
                  </div>
                  <div className="d-flex justify-content-center">
                    <img
                      src={`http://openweathermap.org/img/wn/${item.weather[0].icon}@2x.png`}
                      alt={item.weather[0].description}
                    />
                  </div>
                  <div className='d-flex justify-content-between'>
                    <div>{item.weather[0].main}</div>
                    <div>
                      Feels like {item.main.feels_like} {unitTypeSymbol[unitType]}
                    </div>
                  </div>
                </Card>
              </Col>
            ))}
          </Row>
        </Container>
        </div>
      )}
      </div>
    </>
    
  );
}

export default Weather;

import clear from "../Assets/clear.png";
import cloud from "../Assets/cloud.png";
import drizzle from "../Assets/drizzle.png";
import humidity from "../Assets/humidity.png";
import rain from "../Assets/rain.png";
import snow from "../Assets/snow.png";
import wind from "../Assets/wind.png";
import { LuWind } from "react-icons/lu";
import { BsDroplet } from "react-icons/bs";
import { CiLocationOn } from "react-icons/ci";
import { useEffect, useState } from "react";

const Weather = ({city}) => {
	
	const [weatherData, setWeatherData] = useState(false)

	const allIcons = {
		"01d": clear,
		"01n": clear,
		"02d": cloud,
		"02n": cloud,
		"03d": cloud,
		"03n": cloud,
		"04d": drizzle,
		"04n": drizzle,
		"09d": rain,
		"09n": rain,
		"10d": rain,
		"10n": rain,
		"13d": snow,
		"13n": snow,
		
	}

	// const allIcons = [
	// 	{ code: "01d", icon: clear, description: "clear sky (day)" },
	// 	{ code: "01n", icon: clear, description: "clear sky (night)" },
	  
	// 	{ code: "02d", icon: cloud, description: "few clouds (day)" },
	// 	{ code: "02n", icon: cloud, description: "few clouds (night)" },
	  
	// 	{ code: "03d", icon: cloud, description: "scattered clouds (day)" },
	// 	{ code: "03n", icon: cloud, description: "scattered clouds (night)" },
	  
	// 	{ code: "04d", icon: drizzle, description: "broken clouds (day)" },
	// 	{ code: "04n", icon: drizzle, description: "broken clouds (night)" },
	  
	// 	{ code: "09d", icon: rain, description: "shower rain (day)" },
	// 	{ code: "09n", icon: rain, description: "shower rain (night)" },
	  
	// 	{ code: "10d", icon: rain, description: "rain (day)" },
	// 	{ code: "10n", icon: rain, description: "rain (night)" },
	  
	// 	{ code: "13d", icon: snow, description: "snow (day)" },
	// 	{ code: "13n", icon: snow, description: "snow (night)" },
	//   ];

	  	

	const search = async(city) => {
		if(city === ""){
			alert("Enter the City...")
		}
		try {
			const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&units=metric&appid=${import.meta.env.VITE_APP_ID}`;

			const response = await fetch(url);
			const data = await response.json();

			if (data.cod !== 200) {
				alert("City not found!");
				return;
			  }
			const icon = allIcons[data.weather[0].icon] || clear ;
			const WeatherInfoData = data.weather[0].description;
			setWeatherData({
				humidity: data.main.humidity,
				windSpeed: data.wind.speed,
				temperature: Math.floor(data.main.temp),
				location: data.name,
				icon : icon,
				description : WeatherInfoData,
			})
			
		} catch (error) {
			console.error("Error fetching weather:", error);
		}
	}

	useEffect(() => {
		search(city || "Kolkata");
	},[city]);

	

	if(!weatherData){
		return <p className="text-white text-center mt-10">Loading weather...</p>;
	}

	return (
		<div >
			<div className="flex items-center justify-center gap-2.5 text-white">
				<CiLocationOn className=" text-[17px] left-1" />
				<p className="text-sm">{weatherData.location}</p>
			</div>
			<div className="text-white flex items-center justify-between mx-12 px-5 gap-4.5 h-[55vh] mt-16">
				{/* weather info here */}
				<div className="w-10/12 flex items-center justify-around mt-10w h-full ">
					<div >
						<div className="flex gap-2">
							<h2 className="text-6xl font-extralight">{weatherData.temperature}</h2>
							<span className="text-xs">°C</span>
						</div>
						<p className="text-2xl font-extralight">{weatherData.description}</p>

						<div className="flex items-center gap-6 mt-10 ">
							{/* wind  */}
							<div>
								<div className="flex items-center gap-1">
									<LuWind />
									<p className="text-xs">Wind</p>
								</div>
								<p>{weatherData.windSpeed}km/h</p>
							</div>
							{/* Humidity  */}
							<div>
								<div className="flex items-center gap-1">
									<BsDroplet />
									<p className="text-xs">Humidity</p>
								</div>
								<p>{weatherData.humidity}</p>
							</div>
						</div>
					</div>
					{/* Weather image  */}
					<img src={weatherData.icon} className="h-[350px]"/>
				</div>
				<div className= " h-[50vh] p-3 border border-gray-500 rounded-3xl bg-[#aca7a726] backdrop-blur-3xl">7 day forcast (coming soon..) </div>
			</div>
		</div>
	);
};

export default Weather;

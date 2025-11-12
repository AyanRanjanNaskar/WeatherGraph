import { useState } from "react";
import Header from "./components/Header";
import Weather from "./components/Weather";

function App() {
	const [city, setCity] = useState("");
	const [theme, setTheme] = useState("light");

  	const toggleTheme = () => {
		const newTheme = theme === "light" ? "dark" : "light";
		setTheme(newTheme);

		document.documentElement.classList.toggle("dark", newTheme === "dark")
  }

  console.log({theme});
  
	return (
		<div className="min-h-screen w-full bg-white dark:bg-black relative">
			{/* Emerald Radial Glow Background */}
			{/* <div
				className="absolute inset-0 z-0"
				style={{
					backgroundImage: `radial-gradient(circle 500px at 50% 300px, rgba(16,185,129,0.35), transparent)`,
				}}
			/>
			<Header city={city} setCity={setCity} toggleTheme={toggleTheme} isDark={isDark}/>
			<Weather city={city} /> */}
			<Header setCity={setCity} toggleTheme={toggleTheme} theme={theme}/>
			<Weather city={city} />

		</div>
	);
}

export default App;

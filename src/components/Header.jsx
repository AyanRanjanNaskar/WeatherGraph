import { GiCloudRing } from "react-icons/gi";
import { IoSunny } from "react-icons/io5";
import { TbLocationSearch } from "react-icons/tb";
import { CiLocationOn } from "react-icons/ci";
import { IoIosSunny } from "react-icons/io";
import { IoMoonOutline } from "react-icons/io5";
import { useState } from "react";

const Header = ({setCity, toggleTheme, theme}) => {

	const [input, setInput] = useState("");

	const handleSearch = (e) => {
    e.preventDefault();
		setCity(input);
	};
  
	return (
		<div>
			<div className="sticky top-0  w-screen backdrop-blur-sm px-20 flex justify-between items-center py-3 text-white font-bold text-3xl">
				<h1 className="italic font-semibold">Weather Graph</h1>
				{/* search bar */}
				<div className="relative flex items-center">
					<CiLocationOn className="absolute text-[17px] left-1" />
					<input
						type="search"
						onChange={(e) => setInput(e.target.value)}
						className="bg-gray-800 text-white outline-none w-[40vw] p-2 px-7 text-[12px] rounded font-mono"
					/>
					<TbLocationSearch
						onClick={handleSearch}
						className="absolute right-1.5 text-[17px] hover:text-blue-300"
					/>
				</div>
				<div className="flex items-center transition-all ease-in-out duration-300 shadow-md shadow-purple-400 p-2 rounded-full bg-white">
					{theme !=="light" ? (
						<IoIosSunny
							className="text-yellow-300 text-3xl hover:text-yellow-400 duration-300 cursor-pointer"
							onClick={toggleTheme}
						/>
					) : (
						<IoMoonOutline
							className="text-blue-400 text-3xl hover:text-blue-600 duration-300 cursor-pointer"
							onClick={toggleTheme}
						/>
					)}
				</div>
			</div>
		</div>
	);
};

export default Header;

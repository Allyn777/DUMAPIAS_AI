import { DogIcon, MoonIcon, SunIcon } from 'lucide-react';
import { useState } from 'react';

export default function App() {
  const [text, setText] = useState("allyn");
  const handleInputChange = (e) => {
    setText(e.target.value);
  }

  const handleSubmit = (e) => {
    e.preventDefault();
    alert(text);
    setText("");

  }

  const [theme, setTheme] = useState("light");
  const handleThemeChange = (e) => {
    setTheme(theme == "light" ? "dark" : "light");
  }



  return (
    <div className={` gap-4 min-h-screen flex flex-col items-center justify-center ${theme == "light" ? "bg-white text-black" : "bg-gray-900 text-white"}`}>
      <h1 className="text-2xl font-bold mb-4">Welcome to My App</h1>
      <input className="border border-gray-300 p-2 rounded" placeholder="Enter text" value={text} onChange={handleInputChange} />
      <button className="ml-2 bg-blue-500 text-white p-2 rounded hover:bg-blue-600 margin-left-500px " onClick={handleSubmit}>Submit</button>
      <button onClick={handleThemeChange} className="ml-2 bg-gray-500 text-white p-2 rounded hover:bg-gray-600 margin-left-500px">{
        theme == "light" ? <SunIcon /> : <MoonIcon />
      }
      </button>
      <p className="mt-4">You entered: {text}</p>
    </div>

  );

}


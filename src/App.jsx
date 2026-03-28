import React, { useEffect, useState } from 'react';
import { createTheme, ThemeProvider } from '@mui/material/styles';
import CssBaseline from '@mui/material/CssBaseline';
import Button from "@mui/material/Button";
import Typography from '@mui/material/Typography';
import { Rk } from './store/store';
import Mui from "./components/mui";

// Icons
import SunnyIcon from '@mui/icons-material/Sunny';
import PlaceTwoToneIcon from '@mui/icons-material/PlaceTwoTone';
import AirIcon from '@mui/icons-material/Air';
import CloudRoundedIcon from '@mui/icons-material/CloudRounded';
import WaterDropIcon from '@mui/icons-material/WaterDrop';
import SearchIcon from '@mui/icons-material/Search';

const App = () => {
  // 1. Theme State Logic
  const [mode, setmode] = useState(false); // false = dark, true = light
  const theme = createTheme({ 
    palette: { 
      mode: mode ? "light" : "dark",
      primary: { main: mode ? '#2e6480' : '#d15151' }
    } 
  });

  // 2. Store Selectors
  const fetchWeather = Rk((state) => state.format);
  const fetchForecast = Rk((state) => state.waiter);
  const weatherData = Rk((state) => state.setter);
  const forecastData = Rk((state) => state.petter);

  const [city, setCity] = useState("shahapur");
  const [inputValue, setInputValue] = useState("");
  const [showOverlay, setShowOverlay] = useState(true);

  useEffect(() => {
    fetchWeather(city);
    fetchForecast(city);
  }, [city, fetchWeather, fetchForecast]);

  const handleSearch = () => {
    if (inputValue.trim()) {
      setCity(inputValue);
      setInputValue("");
    }
  };

  const toC = (k) => Math.floor(k - 273.15);
  const condition = weatherData[0]?.weather?.[0]?.main;

  // 3. Dynamic Styles based on Mode & Weather
  const bgGradient = mode 
    ? "from-purple-500 via-sky-100 to-pink-200" // Light Mode Bg
    : "from-pink-200 via-indigo-950 to-slate-900"; // Dark Mode Bg

  const cardBg = mode 
    ? "bg-white/70 border-white/80 shadow-blue-200/50 text-slate-800" 
    : "bg-slate-800/40 border-white/10 shadow-black/40 text-white";

  const subCardBg = mode ? "bg-blue-50/30" : "bg-white/5";

  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      
      <div className={`min-h-screen w-full overflow-x-hidden flex flex-col items-center transition-all duration-500 bg-gradient-to-br ${bgGradient}`}>

      
        <header className={`sticky top-0 z-40 w-full backdrop-blur-md border-b transition-colors duration-500 ${mode ? 'bg-white/60 border-blue-100' : 'bg-slate-900/60 border-white/5'}`}>
          <div className="max-w-6xl mx-auto px-4 py-3 flex flex-col md:flex-row items-center justify-between gap-4">
            <div className="flex items-center justify-between w-full md:w-auto">
              <div className="flex items-center gap-2">
                <CloudRoundedIcon color="primary" />
                <span className={`font-black tracking-tighter text-xl ${mode ? 'text-slate-800' : 'text-white'}`}>Weather</span>
              </div>
              <div className="md:hidden">
                 <Mui setmode={setmode} mode={mode} />
              </div>
            </div>

            <div className={`relative w-full max-w-lg flex items-center border rounded-2xl px-3 transition-all ${mode ? 'bg-white border-blue-200 shadow-sm' : 'bg-white/10 border-white/10 shadow-inner'}`}>
              <SearchIcon className={mode ? 'text-slate-400' : 'text-white/40'} />
              <input
                type="text"
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && handleSearch()}
                placeholder="Search city..."
                className={`w-full bg-transparent border-none outline-none p-3 text-sm md:text-base ${mode ? 'text-slate-800 placeholder-slate-400' : 'text-white placeholder-white/40'}`}
              />
              <Button onClick={handleSearch} size="small" variant="contained" sx={{ borderRadius: '12px', fontWeight: 'bold' }}>GO</Button>
            </div>

            <div className="hidden md:block">
              <Mui setmode={setmode} mode={mode} />
            </div>
          </div>
        </header>

    
        <main className="w-full max-w-6xl p-4 md:p-8 lg:p-10 grid grid-cols-1 lg:grid-cols-12 gap-6 md:gap-10">
          
        
          <div className="lg:col-span-7">
            <section className={`backdrop-blur-2xl border rounded-[2.5rem] p-6 md:p-10 shadow-2xl transition-all duration-500 h-full flex flex-col justify-between overflow-hidden ${cardBg}`}>
              <div>
                <h1 className="text-4xl md:text-6xl font-black flex items-center gap-2 tracking-tight">
                  <PlaceTwoToneIcon fontSize="large" color="primary" /> {weatherData[0]?.name}
                </h1>
                <p className={`font-semibold mt-2 ml-1 ${mode ? 'text-slate-500' : 'text-white/60'}`}>Today, {new Date().toLocaleDateString()}</p>
              </div>

              <div className="flex flex-col md:flex-row items-center justify-around py-10 gap-6">
                <div className="text-center md:text-left">
                  <Typography sx={{ fontSize: { xs: '90px', md: '130px' }, fontWeight: 900, lineHeight: 0.8 }}>
                    {toC(weatherData[0]?.main?.temp)}°
                  </Typography>
                  <p className={`text-2xl uppercase tracking-[0.2em] font-light mt-4 ${mode ? 'text-blue-600' : 'text-sky-400'}`}>{condition}</p>
                </div>
                <SunnyIcon sx={{ fontSize: { xs: 120, md: 180 }, color: '#ffd700', filter: mode ? 'none' : 'drop-shadow(0 0 30px rgba(255,215,0,0.3))' }} className="animate-pulse" />
              </div>

              <div className={`grid grid-cols-3 gap-2 border-t pt-8 ${mode ? 'border-blue-100' : 'border-white/10'}`}>
                {[
                  { label: "Wind", val: `${weatherData[0]?.wind?.speed}km/h`, icon: <AirIcon fontSize="small" /> },
                  { label: "Humidity", val: `${weatherData[0]?.main?.humidity}%`, icon: <WaterDropIcon fontSize="small" /> },
                  { label: "Feels", val: `${toC(weatherData[0]?.main?.feels_like)}°`, icon: <CloudRoundedIcon fontSize="small" /> }
                ].map((s, i) => (
                  <div key={i} className="flex flex-col items-center">
                    <span className={`text-[9px] font-black uppercase mb-1 ${mode ? 'text-slate-400' : 'text-white/30'}`}>{s.label}</span>
                    <span className="font-bold md:text-xl italic">{s.val}</span>
                  </div>
                ))}
              </div>
            </section>
          </div>

          
          <div className="lg:col-span-5 flex flex-col gap-6">
            <div className={`backdrop-blur-xl border rounded-[12px] p-6 shadow-xl transition-all duration-500 ${cardBg}`}>
              <h3 className={`font-bold text-xs uppercase tracking-widest mb-4 px-1  ${mode ? 'text-slate-400' : 'text-white'}`}>Hourly Forecast</h3>
              <div className="flex gap-4 overflow-x-auto pb-4 custom-scroll">
                {forecastData[0]?.list?.slice(0, 10).map((item, i) => (
                  <div key={i} className={`min-w-[85px] rounded-[12px] p-4 flex flex-col items-center border transition-all hover:scale-105 ${subCardBg} ${mode ? 'border-blue-100' : 'border-white/5'}`}>
                    <p className={`text-[10px] font-bold ${mode ? 'text-slate-500' : 'text-white/50'}`}>{item.dt_txt?.slice(11, 16)}</p>
                    <CloudRoundedIcon sx={{ my: 1, color: mode ? '#0284c7' : '#7dd3fc' }} />
                    <p className="font-black text-lg">{toC(item.main?.temp)}°</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="space-y-3">
              {[8, 16, 24, 32].map((i, idx) => (
                <div key={idx} className={`backdrop-blur-md border rounded-[8px] p-4 flex items-center justify-between transition-all hover:-translate-y-1 ${cardBg} ${mode ? 'border-blue-100/50' : 'border-white/5'}`}>
                  <div className="flex flex-col">
                    <span className={`text-[10px] font-black ${mode ? 'text-slate-400' : 'text-white/40'}`}>
                      {new Date(forecastData[0]?.list?.[i]?.dt_txt).toLocaleDateString('en-US', { weekday: 'long' })}
                    </span>
                    <span className="font-bold">{forecastData[0]?.list?.[i]?.weather?.[0]?.main}</span>
                  </div>
                  <div className="flex items-center gap-4">
                    <span className={`text-xs font-bold ${mode ? 'text-blue-600' : 'text-sky-300'}`}>{forecastData[0]?.list?.[i]?.main?.humidity}% 💧</span>
                    <span className="text-2xl font-black">{toC(forecastData[0]?.list?.[i]?.main?.temp)}°</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </main>

        
        {showOverlay && (
          <div className={`fixed inset-0 z-[100] flex flex-col justify-center items-center p-8 text-center transition-all duration-700 ${mode ? 'bg-sky-50' : 'bg-slate-900'}`}>
            <img src="https://static.vecteezy.com/system/resources/thumbnails/055/938/683/small_2x/3d-illustration-weather-png.png" className="w-56 mb-6 drop-shadow-2xl" alt="weather" />
            <h1 className={`text-5xl font-black mb-2 tracking-tighter ${mode ? 'text-slate-800' : 'text-white'}`}>Weather Application</h1>
            <p className={`mb-10 max-w-xs ${mode ? 'text-slate-500' : 'text-white/40'}`}>MY personal weather assistant.</p>
            <Button onClick={() => setShowOverlay(false)} variant="contained" size="large" sx={{ borderRadius: '16px', px: 8, py: 2, fontWeight: 'bold' }}>Get Started</Button>
          </div>
        )}

        <style dangerouslySetInnerHTML={{ __html: `
          .custom-scroll::-webkit-scrollbar { height: 4px; }
          .custom-scroll::-webkit-scrollbar-thumb { background: ${mode ? '#cbd5e1' : 'rgba(255,255,255,0.1)'}; border-radius: 10px; }
        `}} />
      </div>
    </ThemeProvider>
  );
};

export default App;
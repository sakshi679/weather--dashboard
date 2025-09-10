import { Routes, Route } from "react-router-dom";
import SearchPage from "./components/SearchPage";
import WeatherPage from "./components/WeatherPage";

function App() {
  return (
    <Routes>
      <Route path="/" element={<SearchPage />} />
      <Route path="/weather/:city" element={<WeatherPage />} />
    </Routes>
  );
}

export default App;

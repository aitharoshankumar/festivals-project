import { useEffect, useState } from "react";
import "./App.css";

function App() {
  const [festivals, setFestivals] = useState([]);

  useEffect(() => {
    fetch("http://100.53.237.206:5000/api/festivals")
      .then((res) => res.json())
      .then((data) => setFestivals(data))
      .catch((err) => console.error("Error:", err));
  }, []);

  return (
    <div className="app-container">
      <h1 className="app-title">Top 10 Indian Festival</h1>

      {festivals.map((festival, index) => (
        <div key={index} className={`festival-card card-${index % 10}`}>
          <div className="festival-name">{festival.name}</div>
          <div className="festival-date">{festival.date}</div>
          <div className="festival-desc">{festival.description}</div>
        </div>
      ))}
    </div>
  );
}

export default App;

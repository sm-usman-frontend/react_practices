import { useState } from "react";

import Day1Practice from "./components/Day1Practice";
import Day3Practice from "./components/Day3Practice";
import Day4Practice from "./components/Day4Practice";
import Day5Practice from "./components/Day5Practice";
import Day6Practice from "./components/Day6Practice";

function App() {
  // Active day ko track karta hai
  const [activeDay, setActiveDay] = useState(1);

  // Day buttons ka data
  const days = [
    { id: 1, label: "Day 1 Practice" },
    { id: 2, label: "Day 2 Practice" },
    { id: 3, label: "Day 3 Practice" },
    { id: 4, label: "Day 4 Practice" },
    { id: 5, label: "Day 5 Practice" },
    { id: 6, label: "Day 6 Practice" },
  ];

  // Active day ke according practice component show karta hai
  const renderPractice = () => {
    switch (activeDay) {
      case 1:
      case 2:
        // Roadmap mein Day 1–2 ka practical combined hai
        return <Day1Practice />;

      case 3:
        return <Day3Practice />;

      case 4:
        return <Day4Practice />;

      case 5:
        return <Day5Practice />;

      case 6:
        return <Day6Practice />;

      default:
        return <Day1Practice />;
    }
  };

  return (
    <div className="app">
      <header className="header">
        <h1>React JS Practice Project</h1>
        <p>Day 1 to Day 6 Practical Tasks</p>
      </header>

      {/* Day buttons */}
      <nav className="day-navigation">
        {days.map((day) => (
          <button
            key={day.id}
            className={activeDay === day.id ? "day-btn active" : "day-btn"}
            onClick={() => setActiveDay(day.id)}
          >
            {day.label}
          </button>
        ))}
      </nav>

      {/* Selected practice ka output */}
      <main className="practice-container">{renderPractice()}</main>
    </div>
  );
}

export default App;
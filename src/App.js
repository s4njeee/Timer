import React, { useState, useEffect } from "react";
import "./App.css";

function App() {
  const [timers, setTimers] = useState([]);
  const [seconds, setSeconds] = useState("");
  const [description, setDescription] = useState("");

  const addTimer = () => {
    if (!seconds) return;

    const newTimer = {
      id: Date.now(),
      initial: Number(seconds),
      time: Number(seconds),
      description: description || "Timer",
      status: "Paused"
    };

    setTimers((prev) => [...prev, newTimer]);

    setSeconds("");
    setDescription("");
  };

  const playTimer = (id) => {
    setTimers((prev) =>
      prev.map((t) =>
        t.id === id ? { ...t, status: "Playing" } : t
      )
    );
  };

  const pauseTimer = (id) => {
    setTimers((prev) =>
      prev.map((t) =>
        t.id === id ? { ...t, status: "Paused" } : t
      )
    );
  };

  const stopTimer = (id) => {
    setTimers((prev) =>
      prev.map((t) =>
        t.id === id
          ? { ...t, time: t.initial, status: "Paused" }
          : t
      )
    );
  };

  const deleteTimer = (id) => {
    setTimers((prev) => prev.filter((t) => t.id !== id));
  };

  useEffect(() => {
    const interval = setInterval(() => {
      setTimers((prevTimers) =>
        prevTimers.map((t) => {
          if (t.status === "Playing" && t.time > 0) {
            return { ...t, time: t.time - 1 };
          }

          if (t.status === "Playing" && t.time === 0) {
            return { ...t, status: "Finished" };
          }

          return t;
        })
      );
    }, 1000);

    return () => clearInterval(interval);
  }, []);

  const formatTime = (sec) => {
    const m = String(Math.floor(sec / 60)).padStart(2, "0");
    const s = String(sec % 60).padStart(2, "0");
    return `${m}:${s}`;
  };

  return (
    <div className="container">
      <h2>Timers</h2>

      <div className="create-box">
        <h3>Create Timer</h3>

        <input
          type="number"
          placeholder="Seconds"
          value={seconds}
          onChange={(e) => setSeconds(e.target.value)}
        />

        <textarea
          placeholder="Description"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
        />

        <div>
          <button className="save" onClick={addTimer}>
            Save
          </button>

          <button
            onClick={() => {
              setSeconds("");
              setDescription("");
            }}
          >
            Clear
          </button>
        </div>
      </div>

      <div className="timers">
        {timers.map((timer) => (
          <div key={timer.id} className="timer-card">

            <h1>{formatTime(timer.time)}</h1>

            <div className="controls">

                {timer.status === "Paused" && (
                  <button onClick={() => playTimer(timer.id)}>▶</button>
                )}

                {timer.status === "Playing" && (
                  <>
                    <button onClick={() => pauseTimer(timer.id)}>⏸</button>
                    <button onClick={() => stopTimer(timer.id)}>⏹</button>
                  </>
                )}

                {timer.status === "Finished" && (
                  <button onClick={() => stopTimer(timer.id)}>Reset</button>
                )}

                <button onClick={() => deleteTimer(timer.id)}>🗑</button>

              </div>

            <p>{timer.description}</p>

            <small>Status: {timer.status}</small>

          </div>
        ))}
      </div>
    </div>
  );
}

export default App;
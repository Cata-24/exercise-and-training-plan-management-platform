import { useEffect, useState } from "react";
import { TrainingCard } from "./components/TrainingCard";
import plus from './assets/plus-solid-full.svg'
import search from './assets/sistrix-brands-solid-full.svg'
import plus1 from './assets/plus-solid-full-gray.svg'

import "./App.css";

function App() {
  return (
    <div className="App">
      <div className="flex">
        <div className="top">
          <div className="top-text">
            <h1 style={{ fontSize: '30px', margin: '0' ,}}>Training Plans</h1>
            <p style={{ color: '#525252', }}>Manage your existing plans or create new ones</p>
          </div>
          <button className="create">
            <img src={plus} alt="Plus" className="icon"/>
            Create New Training
          </button>
        </div>
        <div className="search-filter">
          <input type="text" placeholder="Search Training..." className="search-input" />
          <select className="filter-select">
            <option selected="selected" id="non_multi_option" value="all">All exercises</option>
            <option value="cardio">cardio</option>
            <option value="strength">strength</option>
            <option value="flexibility">flexibility</option>
            <option value="balance">balance</option>
          </select>
          <select className="filter-select">
            <option value="">Sort by: Date</option>
          </select>
        </div>
        <div className="body-trainings">
          <div className="box-trainings">
            <TrainingCard />
            <TrainingCard />
            <TrainingCard />
            <TrainingCard />
            <TrainingCard />
            <TrainingCard />
          </div>
          <div className="selector">
            <img src={plus1} alt="Plus" style={{ width: '30px', height: '30px'}} />
            <h3 style={{ fontSize: '20px' }}>Select Trainings</h3>
            <p style={{
              textAlign: 'center',
              fontSize: '16px',
            }}>Select the trainings for your plan and configure their frequency, exercises and sets</p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;

import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App";
import CreateNew from "./CreateNew";
import CreateNewExercise from "./CreateNewExercise";
import Exercises from "./Exercises";
import EditTraining from "./EditTraining";
import EditExercise from "./EditExercise";
import Sets from "./Sets";
import SetsOverview from "./SetsOverview";
import Final from "./Final";

import {
  BrowserRouter,
  Routes,
  Route,
  redirectDocument,
  redirect,
} from "react-router-dom";
import "bootstrap/dist/css/bootstrap.min.css";

import "./App.css";

ReactDOM.createRoot(document.getElementById("root")).render(
  <BrowserRouter>
    <Routes>
      <Route path="/App" element={<App />} />
      <Route path="/CreateNew" element={<CreateNew />} />
      <Route path="/CreateNewExercise" element={<CreateNewExercise />} />
      <Route path="/Exercises" element={<Exercises />} />
      <Route path="/EditTraining" element={<EditTraining />} />
      <Route path="/EditExercise" element={<EditExercise />} />
      <Route path="/Sets" element={<Sets />} />
      <Route path="/SetsOverview" element={<SetsOverview />} />
      <Route path="/Final" element={<Final />} />
      <Route path="*" element={<App />} />
    </Routes>
  </BrowserRouter>,
);

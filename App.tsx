// Entry point for the application
import { BrowserRouter, Routes, Route } from "react-router-dom";
import WelcomeScreen from "./src/components/WelcomeScreen";
import Home from "./src/components/Home";
import { app } from "./src/firebase/firebaseConfig";

if (app) {
  console.log("✅ Firebase initialized successfully");
}

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<WelcomeScreen />} />
        <Route path="/home" element={<Home />} />
      </Routes>
    </BrowserRouter>
  );
}

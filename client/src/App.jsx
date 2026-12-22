import React, { useEffect } from "react";
import { Routes, Route } from "react-router-dom";
import axios from "axios";
import {useDispatch} from "react-redux"
import Home from "./pages/Home";
import Auth from "./pages/Auth";
import InterviewPage from "./pages/InterviewPage";
import { setUserData } from "./redux/userSlice";
export const ServerUrl = "http://localhost:8000";


function App() {


  const dispatch = useDispatch()
  useEffect(() => {
    const getUser = async () => {
      try {
        console.log("📡 Fetching current user...");

        const result = await axios.get(
          `${ServerUrl}/api/user/current-user`,
          { withCredentials: true }
        );

        dispatch(setUserData(result.data))
      } catch (error) {
        console.log(
          "❌ Error fetching user:",
          error.response?.data || error.message
        );
        dispatch(setUserData(null))
      }
    };

    getUser();
  }, []);

  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/auth" element={<Auth />} />
      <Route path="/interview" element={<InterviewPage />} />
     
      
    </Routes>
  );
}

export default App;
import axios from "axios";
import { createContext, useEffect } from "react";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";

export const AppContext = createContext();

const AppContextProvider = (props) => {
   const navigate = useNavigate();
   const [user, setUser] = useState(null);
   const [displayForm, setDisplayForm] = useState(false);
   const backendUrl = import.meta.env.VITE_BACKEND_URL;
   const [token, setToken] = useState(localStorage.getItem('token'))
   const [credit, setCredit] = useState(false);

   const loadCreditData = async () => {
      try {
         const response = await axios.post(backendUrl + '/api/user/credits', {}, { headers: { token: token } })
         if (response.data.success) {
            setCredit(response.data.credits);
            setUser(response.data.user)
         }
         else {
            toast.error(response.data.message)
         }


      } catch (error) {
         console.log(error.message);

      }
   }

   const generateImage = async (prompt) => {
      try {
         const response = await axios.post(backendUrl + '/api/image/generate', {prompt} ,{ headers: { token }})

         if(response.data.success){
            loadCreditData();
            return response.data.resultImage
         }else{
            toast.error(response.data.message);
            loadCreditData();
            if(response.data.creditsBalance === 0){
               navigate('/buycredit')
            }
         }

      } catch (error) {
         console.log(error);
      }
   }

   const logout = () => {
      localStorage.removeItem('');
      setToken("");
      setUser(null);
   }


   useEffect(() => {
      if (token) {
         loadCreditData();
      }
   }, [token])

   const value = {
      user, setUser,
      displayForm, setDisplayForm,
      backendUrl,
      token, setToken,
      credit, setCredit,
      loadCreditData,
      logout,
      generateImage
   }

   return (
      <AppContext.Provider value={value} >
         {props.children}
      </AppContext.Provider>
   )
}

export default AppContextProvider
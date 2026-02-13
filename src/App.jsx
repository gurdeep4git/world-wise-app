import { BrowserRouter, Route, Routes, Navigate } from "react-router-dom";
import { useEffect, useState } from "react";
import "./App.css";

import Product from "./pages/Product";
import Homepage from "./pages/HomePage";
import Pricing from "./pages/Pricing";
import Login from "./pages/Login";
import AppLayout from "./pages/AppLayout";
import CityList from "./components/CityList";
import CountryList from "./components/CountryList";
import City from "./components/City";
import Form from "./components/Form";

const BASE_URL = `http://localhost:8000`

function App() {
  const [cities, setCities] = useState([]);
  const [loading, setLoading] = useState(false);

  useEffect(function (){
    async function fetchCities() {
      try{
        setLoading(true)
        const res = await fetch(`${BASE_URL}/cities`)
        const data = await res.json()
        setCities(data)
      }
      catch(e){
        console.error(e)
      } finally{
        setLoading(false)
      }
    }

    fetchCities()
  },[])
  
  return (
    <BrowserRouter>
      <Routes>
        <Route index element={<Homepage/>} />
        <Route path="product" element={<Product />} />
        <Route path="pricing" element={<Pricing />} />
        <Route path="login" element={<Login />} />
        <Route path="app" element={<AppLayout />}>
          <Route index element={<Navigate to="cities" replace />} />
          
          <Route path="cities" element={<CityList cities={cities} loading={loading} />} />
          <Route path="cities/:id" element={<City/>} />
          <Route path="countries" element={<CountryList cities={cities} loading={loading} />} />
          <Route path="form" element={<Form />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;

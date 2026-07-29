import "./App.css";
import "bootstrap/dist/css/bootstrap.min.css";

import { BrowserRouter, Routes, Route } from "react-router-dom";
import { useState } from "react";

import Mynav from "./nav";
import Footer from "./footer";
import MyCarousel from "./caro";
import ProductComponent from "./product";
import Booking from "./booking";
import Login from "./Login";


function Home() {
  return (
    <>
      <Mynav />

      <div style={{ marginTop: "75px" }}>
        <MyCarousel />

        <div id="packages">
          <ProductComponent />
        </div>

        <div id="contact">
          <Footer />
        </div>
      </div>
    </>
  );
}

function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  return (
    <>
      {isLoggedIn ? (
        <BrowserRouter>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/booking" element={<Booking />} />
          </Routes>
        </BrowserRouter>
      ) : (
        <Login setIsLoggedIn={setIsLoggedIn} />
      )}
    </>
  );
}

export default App;
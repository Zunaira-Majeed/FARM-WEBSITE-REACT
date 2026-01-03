import React, { useEffect, useState } from "react";
import Navbar from "./components/Navbar";
import NavbarLinks from "./components/NavbarLinks";
import MobNavBar from "./components/MobNavBar";
import Hero from "./components/Hero";
// import WhatsNew from "./components/WhatsNew";
import CircularSlider from "./components/CircularSlider";
import LazyComponent from "./garbage/LazyComponent";
import ShopByCatagory from "./components/ShopByCatagory";
import Trending from "./components/Trending";
import Footer from "./components/Footer";
import ErrorPage from "./components/ErrorPage";
import Woman from "./components/Collection/Woman";
import ReadyToWear from "./components/Collection-details/woman/ReadyToWear";
import West from "./components/Collection-details/woman/West";
import SleepWear from "./components/Collection-details/woman/SleepWear";
import ModestWear from "./components/Collection-details/woman/ModestWear";
import SingleProduct from "./components/Products/SingleProduct";
import Cart from "./components/Cart";
import MobNavBarLinks from "./components/MobNavBarLinks";
import Example from "./components/Products/random";
import ProductDetailPage from "./components/ProductDetailPage";
import CheckoutPage from "./components/CheckoutPage";


// App.jsx ya main.jsx
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
// import Man from "./components/Collection/Man";
// import Kids from "./components/Collection/Kids";
// import Beauty from "./components/Collection/Beauty";
// import Accessories from "./components/Collection/Accessories";
// import Home from "./components/Collection/Home";
// import Cards from "./components/Cards";
import WhatsNew from "./components/WhatsNew";
//routing
import { BrowserRouter, Routes, Route } from "react-router-dom";
// import { GlobalStyle } from "./components/GlobalStyle";

//context
import { useContext } from "react";
import { circularcontextcreate } from "./components/Context/CircularArrayProvider";
import CircularArrayProvider from "./components/Context/CircularArrayProvider";
import Unstitched from "./components/Collection-details/woman/Unstitched";
import LearnMore from "./components/LearnMore";
import About from "./components/About";
import VisitUs from "./components/VisitUs";
import Login from "./components/Login";
import Signup from "./components/Signup";
import ShopPage from "./components/ShopPage";
import CartPage from "./components/CartPage";
import FarmingGuide from "./components/FarmingGuide";
import { AuthProvider } from "./components/Context/AuthContext";
import CategoryProducts from "./components/CategoryProducts";
import OrderSuccessPage from "./components/OrderSuccessPage";
import ContactPage from "./components/ContactPage";

const App = () => {
  const [showmenuicon, setShowMenuIcon] = useState(false);
  const handleMenuClick = () => {
    console.log("handleMenuClick called");
    setShowMenuIcon(!showmenuicon);
    console.log("showmenuicon (after handleMenuClick):", showmenuicon);
  };

  // return (
  //   <main>
  //     <BrowserRouter BrowserRouter>
  //       <main>
  //         <Navbar />
  //         <NavbarLinks />
  //         <MobNavBar />

  //         <Routes>
  //           <Route
  //             path="/"
  //             element={
  //               <>
  //                 <Hero />
  //                 <CircularArrayProvider>
  //                 <CircularSlider
  //                   heading="WHAT'S <br /> NEW "
  //                   data={contextuse.circularData.WhatsNew}
  //                 />
  //                 </CircularArrayProvider>
  //                 <ShopByCatagory />
  //                 <Trending />
  //               </>
  //             }
  //           />
  //           <Route path="/women" element={<Women />} />
  //           <Route path="/cart" element={<Cart />} />
  //           <Route path="*" element={<ErrorPage />} />
  //         </Routes>

  //         <Footer />
  //       </main>
  //     </BrowserRouter>

  //     {/* <Routes>
  //       <Route path="/womenproducts" element={<WomenProducts/>} />
  //      <Route path="/cart" element={<Cart/>} />
  //      <Route path="*" element={<ErrorPage/>} />
  //    </Routes>
  // </BrowserRouter>

  //     <Navbar />
  //     <NavbarLinks />
  //     <MobNavBar />
  //     <Hero />
  //     <WhatsNew />
  //     <ShopByCatagory/>
  //     <Trending/>
  //     <Footer/> */}
  //   </main>
  // );

  return (

    <AuthProvider AuthProvider>
      <BrowserRouter>
      <main>
        <Navbar />
        <MobNavBarLinks
          showmenuicon={showmenuicon}
          setShowMenuIcon={setShowMenuIcon}
        />
        <MobNavBar
          showmenuicon={showmenuicon}
          setShowMenuIcon={setShowMenuIcon}
        />

        <Routes>
          <Route
            path="/"
            element={
              <div className={showmenuicon && "fixed"}>
                <Hero />
                {/* <WhatsNew /> */}
                <About />
                <ShopByCatagory />
                <VisitUs/>
                {/* <Trending /> */}
              </div>
            }
          />
          {/* <Route path="/Collection/woman" element={<Woman />} />
          <Route path="/rtw" element={<ReadyToWear />} />
          <Route path="/unst" element={<Unstitched />} />
          <Route path="/west" element={<West/>} />
          <Route path="/slpw" element={<SleepWear/>} />
          <Route path="/mdstw" element={<ModestWear/>} /> */}
          <Route path="/Collection">
            <Route path="woman" element={<Woman />} />
            <Route path="ready-to-wear" element={<ReadyToWear />} />
            <Route path="unstitched" element={<Unstitched />} />
            <Route path="west" element={<West />} />
            <Route path="sleepwear" element={<SleepWear />} />
            <Route path="modestwear" element={<ModestWear />} />
          </Route>
          <Route path="singleproduct/:id" element={<SingleProduct />} />
          {/* <Route path="/Collection/man" element={<Man/>} />
          <Route path="/Collection/kids" element={<Kids />} />
          <Route path="/Collection/beauty" element={<Beauty />} />
          <Route path="/Collection/accessories" element={<Accessories />} />
          <Route path="/Collection/home" element={<Home />} /> */}
          ShopPage
          <Route path="/shop" element={<ShopPage/>} />
          <Route path="/shop" element={<ShopPage/>} />
          <Route path="/random" element={<Example/>} />
          <Route path="/cart" element={<CartPage/>} />
          <Route path="/learn-more" element={<LearnMore />} />
          <Route path="/signup" element={<Signup/>} />
          <Route path="/login" element={<Login/>} />
          <Route path="/checkout" element={<CheckoutPage />} />
          <Route path="/order-success" element={<OrderSuccessPage />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="/farming-guide" element={<FarmingGuide/>} />
          <Route path="/product/:id" element={<ProductDetailPage/>} />
          <Route path="/category/:id" element={<CategoryProducts />} />
           <Route path="*" element={<ErrorPage/>} />
        </Routes>

        <Footer />
      </main>
    </BrowserRouter>


    {/* tumhara routing layout */}
    <ToastContainer />
    </AuthProvider>



  );
};

export default App;

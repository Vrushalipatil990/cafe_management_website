// import {
//   BrowserRouter,
//   Routes,
//   Route
// } from "react-router-dom";
// import Navbar from "./components/Navbar";
// import Home from "./pages/Home";
// import Cart from "./pages/Cart";
// import Reservation from "./pages/Reservation";
// import Checkout from "./pages/Checkout";
// import Footer from "./components/Footer";
// import { CartProvider } from "./context/CartContext";
//
// function App() {
//   return (
//     <BrowserRouter>
//       <CartProvider>
//
//         <Navbar />
//
//         <Routes>
//           <Route path="/" element={<Home />} />
//           <Route path="/cart" element={<Cart />} />
//           <Route path="/checkout" element={<Checkout/>}/>
//           <Route path="/reservation" element={<Reservation />} />
//         </Routes>
//
//         <Footer />
//
//       </CartProvider>
//     </BrowserRouter>
//   );
// }
//
// export default App;
//
import {
  BrowserRouter,
  Routes,
  Route,
  Outlet
} from "react-router-dom";

import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import Cart from "./pages/Cart";
import Reservation from "./pages/Reservation";
import Checkout from "./pages/Checkout";
import Footer from "./components/Footer";
import { CartProvider } from "./context/CartContext";

import AdminLayout from "./admin/components/AdminLayout";
import AdminDashboard from "./admin/pages/AdminDashboard";
import AdminProducts from "./admin/pages/AdminProducts";
import AdminOrders from "./admin/pages/AdminOrders";
import AdminReservations from "./admin/pages/AdminReservations";
import AdminTables from "./admin/pages/AdminTables";

function CustomerLayout() {
  return (
      <>
        <Navbar />
        <Outlet />
        <Footer />
      </>
  );
}

function App() {
  return (
      <BrowserRouter>
        <CartProvider>
          <Routes>

            {/* Customer Routes */}
            <Route element={<CustomerLayout />}>
              <Route path="/" element={<Home />} />
              <Route path="/cart" element={<Cart />} />
              <Route path="/checkout" element={<Checkout />} />
              <Route path="/reservation" element={<Reservation />} />
            </Route>

            {/* Admin Routes */}
            <Route path="/admin" element={<AdminLayout />}>
              <Route index element={<AdminDashboard />} />
              <Route path="products" element={<AdminProducts />} />
              <Route path="orders" element={<AdminOrders />} />
              <Route path="reservations" element={<AdminReservations />} />
              <Route path="tables" element={<AdminTables />} />
            </Route>

          </Routes>
        </CartProvider>
      </BrowserRouter>
  );
}

export default App;
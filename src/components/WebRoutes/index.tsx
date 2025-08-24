import { Routes, Route, useLocation } from 'react-router-dom';
import Navbar from '../Navbar';
import HomePage from '../../pages/Home';
import Footer from '../footer';
import { CategoryFilterProvider } from '../../utils/filterProvider';
import { CartProvider } from '../../utils/hooks/UseCart';
import OrderList from '../../pages/Home/OurMenu/OrderList';
import CheckOut from '../../pages/CheckOut';
import AddressModal from '../../pages/CheckOut/Adress';
import Contact from '../../pages/Contact';
import AboutUs from '../../pages/About';
import SignUp from '../../pages/SignUp';
import LogIn from '../../pages/logIn';
import { inputSignUp } from '../../utils/Data/sign';
import Menu from '../../pages/Menu';

export default function App() {
  const location = useLocation();
  const hideLayout = location.pathname === "/signUp" || location.pathname === "/logIn";

  return (
    <div className="min-h-screen">
      <CartProvider>
        <CategoryFilterProvider>
          {!hideLayout && <Navbar />}


          <main>
            <Routes>
              <Route path="/" element={<HomePage />} />
              <Route path="/orderList" element={<OrderList />} />
              <Route path="/Menu" element={<Menu />} />
              <Route path="/CheckOut" element={<CheckOut />} />
              <Route path="/address" element={<AddressModal />} />
              <Route path="/contact" element={<Contact />} />
              <Route path="/about" element={<AboutUs />} />
              <Route path="/signUp" element={<SignUp to='/signUp' title='Sign up' subtitle='Log in' input={inputSignUp} />} />
              <Route path="/logIn" element={<LogIn />} />

            </Routes>
          </main>
        </CategoryFilterProvider>
      </CartProvider>

      {/* Если не SignUp → показываем Footer */}
      {!hideLayout && <Footer />}
    </div>
  );
}

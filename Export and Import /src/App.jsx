// import {
//   BrowserRouter as Router,
//   Routes,
//   Route,
//   useNavigate,
//   useLocation,
// } from "react-router-dom";
// import { useState, useEffect } from "react";
// import Navbar from "./components/Navbar";
// import Footer from "./components/Footer";
// import WhatsAppButton from "./components/WhatsAppButton";

// // Pages
// import HomePage from "./pages/HomePage";
// import ServicesPage from "./pages/ServicesPage";
// import ProductsPage from "./pages/ProductsPage";
// import ProductDetailsPage from "./pages/ProductDetailsPage";
// import CountriesPage from "./pages/CountriesPage";
// import AboutPage from "./pages/AboutPage";
// import ContactPage from "./pages/ContactPage";
// import QuotePage from "./pages/QuotePage";
// import CalculatorPage from "./pages/CalculatorPage";
// import TrackingPage from "./pages/TrackingPage";
// import LoginPage from "./pages/LoginPage";
// import RegisterPage from "./pages/RegisterPage";
// import ProfilePage from "./pages/ProfilePage";
// import UserDashboard from "./pages/UserDashboard";
// import AdminDashboard from "./pages/AdminDashboard";

// function ScrollToTop() {
//   const { pathname } = useLocation();

//   useEffect(() => {
//     window.scrollTo({
//       top: 0,
//       left: 0,
//       behavior: "smooth",
//     });
//   }, [pathname]);

//   return null;
// }

// function AppContent() {
//   const navigate = useNavigate();
//   const location = useLocation();
//   const [user, setUser] = useState(null);

//   const isDashboard =
//     location.pathname === "/user-dashboard" ||
//     location.pathname === "/admin-dashboard";
//   const isAuthPage =
//     location.pathname === "/login" || location.pathname === "/register";

//   const setPage = (page, state = null) => {
//     const routes = {
//       Home: "/",
//       Services: "/services",
//       Products: "/products",
//       ProductDetails: "/product-details",
//       Countries: "/countries",
//       About: "/about",
//       Contact: "/contact",
//       Quote: "/quote",
//       Calculator: "/calculator",
//       Tracking: "/tracking",
//       Login: "/login",
//       Register: "/register",
//       Profile: "/profile",
//       UserDashboard: "/user-dashboard",
//       AdminDashboard: "/admin-dashboard",
//     };

//     if (state) {
//       navigate(routes[page], { state });
//     } else {
//       navigate(routes[page]);
//     }
//   };

//   return (
//     <div className="min-h-screen bg-[#000000] font-sans">
//       <ScrollToTop />
//       {!isDashboard && !isAuthPage && (
//         <Navbar
//           page={getCurrentPage(location.pathname)}
//           setPage={setPage}
//           user={user}
//           setUser={setUser}
//         />
//       )}
//       <main>
//         <Routes>
//           <Route path="/" element={<HomePage setPage={setPage} />} />
//           <Route
//             path="/services"
//             element={<ServicesPage setPage={setPage} />}
//           />
//           <Route
//             path="/products"
//             element={<ProductsPage setPage={setPage} />}
//           />
//           <Route
//             path="/product-details"
//             element={<ProductDetailsPage setPage={setPage} />}
//           />
//           <Route
//             path="/countries"
//             element={<CountriesPage setPage={setPage} />}
//           />
//           <Route path="/about" element={<AboutPage setPage={setPage} />} />
//           <Route path="/contact" element={<ContactPage setPage={setPage} />} />
//           <Route path="/quote" element={<QuotePage setPage={setPage} />} />
//           <Route
//             path="/calculator"
//             element={<CalculatorPage setPage={setPage} />}
//           />
//           <Route
//             path="/tracking"
//             element={<TrackingPage setPage={setPage} />}
//           />
//           <Route
//             path="/login"
//             element={<LoginPage setPage={setPage} setUser={setUser} />}
//           />
//           <Route
//             path="/register"
//             element={<RegisterPage setPage={setPage} setUser={setUser} />}
//           />
//           <Route
//             path="/profile"
//             element={
//               <ProfilePage user={user} setUser={setUser} setPage={setPage} />
//             }
//           />
//           <Route
//             path="/user-dashboard"
//             element={
//               <UserDashboard user={user} setPage={setPage} setUser={setUser} />
//             }
//           />
//           <Route
//             path="/admin-dashboard"
//             element={
//               <AdminDashboard user={user} setPage={setPage} setUser={setUser} />
//             }
//           />
//         </Routes>
//       </main>
//       {!isDashboard && !isAuthPage && <Footer setPage={setPage} />}
//       {!isAuthPage && <WhatsAppButton />}
//     </div>
//   );
// }

// function getCurrentPage(pathname) {
//   const pageMap = {
//     "/": "Home",
//     "/services": "Services",
//     "/products": "Products",
//     "/product-details": "ProductDetails",
//     "/countries": "Countries",
//     "/about": "About",
//     "/contact": "Contact",
//     "/quote": "Quote",
//     "/calculator": "Calculator",
//     "/tracking": "Tracking",
//     "/login": "Login",
//     "/register": "Register",
//     "/profile": "Profile",
//     "/user-dashboard": "UserDashboard",
//     "/admin-dashboard": "AdminDashboard",
//   };
//   return pageMap[pathname] || "Home";
// }

// export default function App() {
//   return (
//     <Router>
//       <AppContent />
//     </Router>
//   );
// }
import {
  BrowserRouter as Router,
  Routes,
  Route,
  useNavigate,
  useLocation,
} from "react-router-dom";
import { useState, useEffect } from "react";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import WhatsAppButton from "./components/WhatsAppButton";

// Pages
import HomePage from "./pages/HomePage";
import ServicesPage from "./pages/ServicesPage";
import ProductsPage from "./pages/ProductsPage";
import ProductDetailsPage from "./pages/ProductDetailsPage";
import CountriesPage from "./pages/CountriesPage";
import AboutPage from "./pages/AboutPage";
import ContactPage from "./pages/ContactPage";
import QuotePage from "./pages/QuotePage";
import CalculatorPage from "./pages/CalculatorPage";
import TrackingPage from "./pages/TrackingPage";
import LoginPage from "./pages/LoginPage";
import RegisterPage from "./pages/RegisterPage";
import ProfilePage from "./pages/ProfilePage";
import UserDashboard from "./pages/UserDashboard";
import AdminDashboard from "./pages/AdminDashboard";
import HelpCenterPage from "./pages/HelpCenterPage";
import TermsPage from "./pages/TermsPage";
import PrivacyPage from "./pages/PrivacyPage";
import BlogPage from "./pages/BlogPage";
import BlogDetailsPage from "./pages/BlogDetailsPage"; // Import Blog Details
import NotFoundPage from "./pages/NotFoundPage";

function ScrollToTop() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo({
      top: 0,
      left: 0,
      behavior: "smooth",
    });
  }, [pathname]);

  return null;
}

function AppContent() {
  const navigate = useNavigate();
  const location = useLocation();
  const [user, setUser] = useState(null);

  const isDashboard =
    location.pathname === "/user-dashboard" ||
    location.pathname === "/admin-dashboard";
  const isAuthPage =
    location.pathname === "/login" || location.pathname === "/register";

  const setPage = (page, state = null) => {
    const routes = {
      Home: "/",
      Services: "/services",
      Products: "/products",
      ProductDetails: "/product-details",
      Countries: "/countries",
      About: "/about",
      Contact: "/contact",
      Quote: "/quote",
      Calculator: "/calculator",
      Tracking: "/tracking",
      Login: "/login",
      Register: "/register",
      Profile: "/profile",
      UserDashboard: "/user-dashboard",
      AdminDashboard: "/admin-dashboard",
      Blog: "/blog",
      BlogDetails: "/blog-details",
      Help: "/help",
      Terms: "/terms",
      Privacy: "/privacy",
    };

    if (state) {
      navigate(routes[page], { state });
    } else {
      navigate(routes[page]);
    }
  };

  return (
    <div className="min-h-screen bg-[#000000] font-sans">
      <ScrollToTop />
      {!isDashboard && !isAuthPage && (
        <Navbar
          page={getCurrentPage(location.pathname)}
          setPage={setPage}
          user={user}
          setUser={setUser}
        />
      )}
      <main>
        <Routes>
          <Route path="/" element={<HomePage setPage={setPage} />} />
          <Route
            path="/services"
            element={<ServicesPage setPage={setPage} />}
          />
          <Route
            path="/products"
            element={<ProductsPage setPage={setPage} />}
          />
          <Route
            path="/product-details"
            element={<ProductDetailsPage setPage={setPage} />}
          />
          <Route
            path="/countries"
            element={<CountriesPage setPage={setPage} />}
          />
          <Route path="/about" element={<AboutPage setPage={setPage} />} />
          <Route path="/contact" element={<ContactPage setPage={setPage} />} />
          <Route path="/quote" element={<QuotePage setPage={setPage} />} />
          <Route path="/blog" element={<BlogPage setPage={setPage} />} />
          <Route
            path="/blog-details"
            element={<BlogDetailsPage setPage={setPage} />}
          />
          <Route
            path="/calculator"
            element={<CalculatorPage setPage={setPage} />}
          />
          <Route
            path="/tracking"
            element={<TrackingPage setPage={setPage} />}
          />
          <Route
            path="/login"
            element={<LoginPage setPage={setPage} setUser={setUser} />}
          />
          <Route
            path="/register"
            element={<RegisterPage setPage={setPage} setUser={setUser} />}
          />
          <Route
            path="/profile"
            element={
              <ProfilePage user={user} setUser={setUser} setPage={setPage} />
            }
          />
          <Route
            path="/user-dashboard"
            element={
              <UserDashboard user={user} setPage={setPage} setUser={setUser} />
            }
          />
          <Route
            path="/admin-dashboard"
            element={
              <AdminDashboard user={user} setPage={setPage} setUser={setUser} />
            }
          />
          <Route path="/help" element={<HelpCenterPage setPage={setPage} />} />
          <Route path="/terms" element={<TermsPage setPage={setPage} />} />
          <Route path="/privacy" element={<PrivacyPage setPage={setPage} />} />
          <Route path="*" element={<NotFoundPage setPage={setPage} />} />
        </Routes>
      </main>
      {!isDashboard && !isAuthPage && <Footer setPage={setPage} />}
      {!isAuthPage && <WhatsAppButton />}
    </div>
  );
}

function getCurrentPage(pathname) {
  const pageMap = {
    "/": "Home",
    "/services": "Services",
    "/products": "Products",
    "/product-details": "ProductDetails",
    "/countries": "Countries",
    "/about": "About",
    "/contact": "Contact",
    "/quote": "Quote",
    "/blog": "Blog",
    "/blog-details": "BlogDetails",
    "/calculator": "Calculator",
    "/tracking": "Tracking",
    "/login": "Login",
    "/register": "Register",
    "/profile": "Profile",
    "/user-dashboard": "UserDashboard",
    "/admin-dashboard": "AdminDashboard",
    "/help": "Help",
    "/terms": "Terms",
    "/privacy": "Privacy",
  };
  return pageMap[pathname] || "Home";
}

export default function App() {
  return (
    <Router>
      <AppContent />
    </Router>
  );
}

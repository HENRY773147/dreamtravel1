import { Route, Routes, Navigate, Outlet } from "react-router-dom";
import './App.css';
import Navbar from './components/Navbar'; 
import { AuthContext } from './context/AuthContext';
import { useContext } from 'react';

import Home from './routes/Home';
import MapWithLiveTracking from "./pages/map/MapWithLiveTracking";
import About from './routes/About';
import Service from './routes/Service';
import Contact from './routes/Contact';
import SignUp from './pages/Auth/SignUp';
import Login from './pages/Auth/Login';
import GuideProfileForm from './pages/Guider/GuideProfileForm'; 
import AdminLayout from './pages/Admin/AdminLayout';
import Dashboard from './pages/Admin/Dashboard';
import UserHotelList from './pages/User/Hotels/HotelList';
import UserRoomList from './pages/User/Rooms/RoomList';
import UserBookingList from './pages/User/Bookings/BookingList';
import AddBook from './pages/User/Bookings/AddBook';
import TravelChatbot from "./components/TravelChatbot";
import Printkey from "./components/Printkey";

import EditVehicle from './pages/Vehicle/EditVehicle';
import AddVehicle from './pages/Vehicle/AddVehicle';
import BookedVehicles from "./pages/Vehicle/BookedVehicles";
import UpdateVehicle from './pages/Vehicle/UpdateVehicle';
import VehicleRent from './pages/Vehicle/VehicleRent';
import RentalForm from './pages/Vehicle/RentalForm';
import Invoice from "./pages/Vehicle/Invoice";
import Tracking from "./components/tracking";
import Inform from "./components/inform";
import NotificationPage from './pages/Admin/NotificationPage';
import EditGuides from './pages/Guider/EditGuides';
import AddGuide from './pages/Guider/AddGuide';
import GuideDisplay from "./pages/Guider/GuideDisplay";
import BookGuideForm from "./pages/Guider/BookGuideForm";
import BookedGuide from './pages/Guider/BookedGuide';
import CompletedBookings from "./pages/Guider/CompletedBookings";
import UpdateGuide from "./pages/Guider/UpdateGuide";

import Weather from './pages/Weather/Weather';
import HotelList from "./pages/Admin/Hotels/HotelList";
import AddHotel from './pages/Admin/Hotels/AddHotel';
import EditHotel from './pages/Admin/Hotels/EditHotel';
import RoomList from "./pages/Admin/Rooms/RoomList";
import AddRoom from './pages/Admin/Rooms/AddRoom';
import EditRoom from './pages/Admin/Rooms/EditRoom';
import BookingList from './pages/Admin/Boookings/BookingList';
import SriLankaSafetyPage from './pages/trip/SriLankaSafetyPage';
import RecentMedia   from './pages/trip/RecentMedia';
import GettingAboutPage from "./pages/trip/GettingAboutPage";
import Budgetpage from "./pages/trip/BudgetPage"; 
import PackingSuggestionsPage from "./pages/trip/PackingSuggestionsPage";

// Layout components
const PublicLayout = () => (
  <>
    <TravelChatbot/>
    <Navbar />
    <Outlet />
    
  </>
);

const PrivateLayout = () => (
  <>
  <TravelChatbot/>
    <Navbar />
    <Outlet />
  </>
);

const AdminRoute = ({ children }) => {
  const { user } = useContext(AuthContext);
  return user?.isAdmin ? (
    <AdminLayout >
      {children}
    </AdminLayout>
  ) : <Navigate to="/Auth/Login" replace />;
};

const PrivateRoute = () => {
  const { user } = useContext(AuthContext);
  return user ? <PrivateLayout /> : <Navigate to="/Auth/Login" replace />;
};

function App() {
  return (
    <div className="App">
      <Routes>
        {/* Public Routes */}
        <Route element={<PublicLayout />}>
          <Route path="/components/Printkey" element={<Printkey />} />
          <Route path="/components/TravelChatbot" element={<TravelChatbot />} />
          <Route path="/" element={<Home />} />
          <Route path="/map" element={<MapWithLiveTracking />} /> 
          <Route path="/about" element={<About />} />
          <Route path="/service" element={<Service />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/Auth/SignUp" element={<SignUp />} />
          <Route path="/Auth/Login" element={<Login />} />
          <Route path="/guides" element={<GuideDisplay />} />
          <Route path="/Vehicle/Vehicle" element={<VehicleRent />} />
          <Route path="/hotels" element={<UserHotelList />} />
        </Route>

        {/* Private Routes (non-admin) */}
        <Route element={<PrivateRoute />}>
          <Route path="/components/tracking" element={<Tracking />} />
          <Route path="/components/inform" element={<Inform />} />
          <Route path="/rentalform" element={<RentalForm />} />
          <Route path="/Guider/guide-profile-form" element={<GuideProfileForm />} />
          <Route path="/Vehicle/Booked" element={<BookedVehicles />} />
          <Route path="/invoice" element={<Invoice />} />
          <Route path="/rooms/:hotelId" element={<UserRoomList />} />
          <Route path="/rooms/:roomId/book" element={<AddBook />} />
          <Route path="/bookings" element={<UserBookingList />} />
          <Route path="/weather" element={<Weather />} />
          <Route path="/book/:id" element={<BookGuideForm />} />
          <Route path="/Guider/Booked" element={<BookedGuide />} />
          <Route path="/Guider/Completed" element={<CompletedBookings />} />
        </Route>

        {/* Admin Routes */}
          <Route path="/admin" element={<AdminRoute><Dashboard /></AdminRoute>} />
          <Route path="/admin/notifications" element={<AdminRoute><NotificationPage /></AdminRoute>} />
          <Route path="/admin/hotels" element={<AdminRoute><HotelList /></AdminRoute>} />
          <Route path="/admin/hotels/add" element={<AdminRoute><AddHotel /></AdminRoute>} />
          <Route path="/admin/hotels/edit/:id" element={<AdminRoute><EditHotel /></AdminRoute>} />
          <Route path="/admin/hotels/:id/rooms" element={<AdminRoute><RoomList /></AdminRoute>} />
          <Route path="/admin/hotels/:id/rooms/add" element={<AdminRoute><AddRoom /></AdminRoute>} />
          <Route path="/admin/hotels/rooms/edit/:id" element={<AdminRoute><EditRoom /></AdminRoute>} />
          <Route path="/admin/bookings" element={<AdminRoute><BookingList /></AdminRoute>} />
          <Route path="/admin/Guider/Add" element={<AdminRoute><AddGuide /></AdminRoute>} />
          <Route path="/admin/Guider/Edit" element={<AdminRoute><EditGuides /></AdminRoute>} />
          <Route path="/admin/Guider/Booked" element={<AdminRoute><BookedGuide /></AdminRoute>} />
          <Route path="/admin/Guider/Completed" element={<AdminRoute><CompletedBookings /></AdminRoute>} />
          <Route path="/admin/book/:id" element={<AdminRoute><BookGuideForm /></AdminRoute>} />
          <Route path="/admin/Vehicle/Edit" element={<AdminRoute><EditVehicle /></AdminRoute>} />
          <Route path="/admin/Vehicle/Add" element={<AdminRoute><AddVehicle /></AdminRoute>} />
          <Route path="/admin/Vehicle/Booked" element={<AdminRoute><BookedVehicles /></AdminRoute>} />
          <Route path="/admin/Vehicle/Update/:vehicle_id" element={<AdminRoute><UpdateVehicle /></AdminRoute>} />
          <Route path="/Guider/Update/:id" element={<UpdateGuide />} />
          <Route path="/trip/SriLankaSafetyPage" element={<SriLankaSafetyPage />} />
          <Route path="/trip/RecentMedia" element={<RecentMedia />} />
         <Route path="/trip/GettingAboutPage" element={<GettingAboutPage />} />
      <Route path="/trip/Budgetpage" element={<Budgetpage />} />
      <Route path="/trip/PackingSuggestionsPage" element={<PackingSuggestionsPage />} />
        
      </Routes>
    </div>
  );
}

export default App;
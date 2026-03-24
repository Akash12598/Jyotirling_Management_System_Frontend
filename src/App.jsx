import { BrowserRouter, Routes, Route } from "react-router-dom";
import Homepage from "./assets/pages/Homepage";
import Registerpage from "./assets/pages/Registerpage";
import Dashpage from "./assets/pages/Dashpage";
import BookingPage from "./assets/pages/BookingPage";
import Temples from "./assets/pages/Temples";
import About from "./assets/pages/About"
import Contact from "./assets/pages/Contact"
import Admin from "./assets/pages/Admin"
import Profile from "./assets/pages/Profile"
import TicketBooking from "./assets/pages/TicketBooking";
import PaymentPage from "./assets/pages/PaymentPage";
import MyTickets from "./assets/pages/MyTickets";
import AdminRegister from "./assets/pages/AdminRegister";
import AdminDash from "./assets/pages/AdminDash";
import AddSlot from "./assets/pages/AddSlot";
import SlotList from "./assets/pages/SlotList";
import TempleHistory from "./assets/pages/TempleHistory";
import AddNotice from "./assets/pages/AddNotice";
import AdminBookings from "./assets/pages/AdminBookings";
import ManageNotices from "./assets/pages/NoticeList";
import Donation from "./assets/pages/Donation";
import Layout from "./components/Layout";
import AdminDonationList from "./assets/pages/AdminDonationList";
import DonationSuccess from "./assets/pages/DonationSuccess";
import MyDonations from "./assets/pages/MyDonations";


function App() {
  return (
    <BrowserRouter>
      <Routes>

        <Route path="/" element={<Homepage />} />


        <Route element={<Layout />}>
          <Route path="/temples" element={<Temples />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/admin" element={<Admin />} />
          <Route path="/profile" element={<Profile />} />
          <Route path="/dashpage" element={<Dashpage />} />
          <Route path="/booking" element={<BookingPage />} />
          <Route path="/ticket-booking" element={<TicketBooking />} />
          <Route path="/PaymentPage" element={<PaymentPage />} />
          <Route path="/my-tickets" element={<MyTickets />} />
          <Route path="/my-donations" element={<MyDonations />} />
          <Route path="/AdminDash" element={<AdminDash />} />
          <Route path="/donation" element={<Donation />} />
          <Route path="/donation-success" element={<DonationSuccess />} />
          <Route path="/admin/donations" element={<AdminDonationList />} />
          <Route path="/Addslot" element={<AddSlot />} />
          <Route path="/SlotList" element={<SlotList />} />
          <Route path="/temple-history" element={<TempleHistory />} />
          <Route path="/addnotice" element={<AddNotice />} />
          <Route path="/NoticeList" element={<ManageNotices />} />
          <Route path="/admin-bookings" element={<AdminBookings />} />
        </Route>

        <Route path="/register" element={<Registerpage />} />
        <Route path="/AdminRegister" element={<AdminRegister />} />

      </Routes>
    </BrowserRouter>
  );
}


export default App;


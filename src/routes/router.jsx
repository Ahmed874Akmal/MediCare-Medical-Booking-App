
import { createBrowserRouter } from "react-router-dom";

import Navbar from "../components/Navbar";

import DoctorsPage from "../pages/DoctorsPage";
import DoctorDetailsPage from "../pages/DoctorDetailsPage";
import BookAppointmentPage from "../pages/BookAppointmentPage";
import AppointmentsPage from "../pages/AppointmentsPage";
import ProfilePage from "../pages/ProfilePage";
import NotFoundPage from "../pages/NotFoundPage";

function MainLayout({ children }) {
  return (
    <>
      <Navbar />
      {children}
    </>
  );
}

const router = createBrowserRouter(
  [
    {
      path: "/",
      element: (
        <MainLayout>
          <DoctorsPage />
        </MainLayout>
      ),
    },
    {
      path: "/doctors/:id",
      element: (
        <MainLayout>
          <DoctorDetailsPage />
        </MainLayout>
      ),
    },
    {
      path: "/book-appointment/:id",
      element: (
        <MainLayout>
          <BookAppointmentPage />
        </MainLayout>
      ),
    },
    {
      path: "/appointments",
      element: (
        <MainLayout>
          <AppointmentsPage />
        </MainLayout>
      ),
    },
    {
      path: "/profile",
      element: (
        <MainLayout>
          <ProfilePage />
        </MainLayout>
      ),
    },
    {
      path: "*",
      element: <NotFoundPage />,
    },
  ],
  {
    basename: "/MediCare-Medical-Booking-App",
  }
);

export default router;

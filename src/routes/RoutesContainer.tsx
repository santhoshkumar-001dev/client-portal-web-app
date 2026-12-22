// * ========== React ==========
import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom";

// * ========== Pages ==========
import LoginPage from "@/pages/login-page/LoginPage";
import NotFoundPage from "./NotFoundPage";
import ResetPasswordPage from "@/pages/login-page/ResetPasswordPage";
import HomePage from "@/pages/home/HomePage";
import DetailsMain from "@/pages/details/DetailsMain";
import CostSheet from "@/pages/costBreakup/CostSheet";
import PaymentSchedule from "@/pages/paymentSchedule/PaymentSchedule";
import Payments from "@/pages/payments/Payments";
import AgreementProgress from "@/pages/agrementProgress/AgreementProgress";
import DemandPortal from "@/pages/demandLetter/DemandPortal";
import ReferenceMain from "@/pages/reference/ReferenceMain";
import FloorPlanMain from "@/pages/floorPlan/FloorPlanMain";
import TicketsPage from "@/pages/tickets/TicketsPage";
import BookingFormMain from "@/pages/bookingFrom/BookingFormMain";
// * Un-Used Pages
// import ConstructionProgressPage from "@/pages/constructionProgress/ConstructionProgressPage";
// import OtherProjectsPage from "@/pages/otherProjects/OtherProjectsPage";
// import RevisitPage from "@/pages/revisit/RevisitPage";
// import ParentDocumentsPage from "@/pages/parentDocuments/ParentDocumentsPage";
// import CheckList from "@/pages/checklist/CheckList";
// import CustomizationPage from "@/pages/customization/CustomizationPage";

// * ========== Layout Containers ==========
import AuthContainer from "@/pages/auth/AuthContainer";
import CustomerAppRoot from "@/pages/CustomerAppRoot";
import ProtectedRoutes from "./ProtectedRoutes";
import PublicRoutes from "./PublicRoutes";
import MandatoryResetPasswordPage from "@/components/MandatoryResetPasswordPage";
import AuthBootstrap from "@/hooks/AuthBootstrap";

// * ========== Main Routes Container ===========
const RoutesContainer = () => {
  // *********** Container ************
  return (
    <BrowserRouter>
    <AuthBootstrap>
      <Routes>
        {/* //* ========== Public Routes ========== */}
        <Route path="/" element={<PublicRoutes />}>
          <Route index element={<Navigate to={"auth"} />} />
          {/* Login Routes */}
          <Route path="auth" element={<AuthContainer />}>
            <Route index element={<LoginPage />} />
            {/* Change this route in The Mail Button */}
            <Route
              path="reset-password/:token"
              element={<ResetPasswordPage />}
            />
          </Route>
        </Route>

        {/* //* ========== Protected App Routes ========== */}
        <Route path="app" element={<ProtectedRoutes />}>
          <Route index element={<Navigate to={"customer-portal"} />} />

          {/* //*========== Mandatory Reset ========== */}
          <Route
            path="mandatory-reset"
            element={<MandatoryResetPasswordPage />}
          />

          <Route path="customer-portal" element={<CustomerAppRoot />}>
            <Route index element={<Navigate to={"home"} />} />
            <Route path="home" element={<HomePage />} />
            <Route path="details" element={<DetailsMain />} />
            <Route path="bookingform" element={<BookingFormMain />} />
            <Route path="costsheet" element={<CostSheet />} />
            <Route path="paymentschedule" element={<PaymentSchedule />} />
            <Route path="payments" element={<Payments />} />
            <Route path="AgrementProgress" element={<AgreementProgress />} />
            <Route path="demandletter" element={<DemandPortal />} />
            <Route path="reference" element={<ReferenceMain />} />
            <Route path="floorplan" element={<FloorPlanMain />} />
            <Route path="tickets" element={<TicketsPage />} />

            {/* <Route path="revisit" element={<RevisitPage />} />
            <Route
              path="constructionProgress"
              element={<ConstructionProgressPage />}
            />
            <Route path="otherProjects" element={<OtherProjectsPage />} />
            <Route path="parentDoucments" element={<ParentDocumentsPage />} /> */}
            {/* <Route path="customization" element={<CustomizationPage />} /> */}
            {/* <Route path="tickets" element={<TicketsMain />} /> */}
          </Route>
        </Route>

        <Route path="*" element={<NotFoundPage />} />
      </Routes>
      </AuthBootstrap>
    </BrowserRouter>
  );
};

export default RoutesContainer;

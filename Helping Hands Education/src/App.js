import { BrowserRouter, Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import StudentForm from "./pages/StudentForm";
import DonorPage from "./pages/DonorPage";
import RequestLookup from "./pages/RequestLookup";
import Navbar from "./components/Navbar";
import { LanguageProvider } from "./context/LanguageContext";

export default function App() {
  return (
    <LanguageProvider>
      <BrowserRouter>
        <Navbar />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/request" element={<StudentForm />} />
          <Route path="/donors" element={<DonorPage />} />
          <Route path="/lookup" element={<RequestLookup />} />
        </Routes>
      </BrowserRouter>
    </LanguageProvider>
  );
}

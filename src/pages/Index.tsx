import Header from "@/components/Header";
import Footer from "@/components/Footer";
import FloatingButtons from "@/components/FloatingButtons";
import { Outlet } from "react-router-dom";

const Index = () => {
  return (
    <main className="min-h-screen">
      <Header />
      <Outlet />
      <Footer />
      <FloatingButtons />
    </main>
  );
};

export default Index;

import Navbar from "../../components/Navbar/Navbar";
import { Outlet } from "react-router-dom";

export default function Layout() {
  return (
    <>
      <Navbar />
      <main className="min-h-screen bg-[#F8FAFC] pt-16 pb-20 md:ml-20 md:pb-0 lg:ml-60 lg:pt-0">
        <Outlet />
      </main>
    </>
  );
}

import { Outlet } from "react-router-dom";
import { Footer } from "../components/footer";
import { Header } from "../components/header";

export const MainLayout = () => {
  return (
    <div>
      <Header />
      <main className="px-12 my-8">
        <Outlet />
      </main>
      <Footer />
    </div>
  );
};

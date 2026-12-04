import { Outlet } from "react-router-dom";
import Header from "./ui/Header";
import Footer from "./ui/Footer";

export default function Layout() {
    return (
        <div className="flex min-h-screen flex-col">
            <Header />

            <main className="flex-1 mt-5 mb-5">
                <Outlet />
            </main>

            <Footer />
        </div>
    );
}
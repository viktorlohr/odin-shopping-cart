import { Outlet } from "react-router";
import Navbar from "./components/navbar";

export default function App() {
  return (
    <>
      <Navbar />
      <main>
        <Outlet />
      </main>
    </>
  );
}

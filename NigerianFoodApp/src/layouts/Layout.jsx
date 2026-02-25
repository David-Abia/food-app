import { Outlet } from "react-router-dom"
import Navbar from "../components/Navbar"
import Footer from "../components/Footer"

export default function Layout(){
  return(
    <>
      <Navbar />
      <main className="max-w-7xl mx-auto p-6 min-h-[calc(100vh-128px)]">
        <Outlet />
      </main>
      <Footer />
    </>
  )
}
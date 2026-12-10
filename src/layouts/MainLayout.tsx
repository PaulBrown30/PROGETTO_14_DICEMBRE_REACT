import { Outlet } from "react-router"
import TopBar from "../components/TopBar"



const MainLayout = () => {
  return <>
    <section className="flex flex-col bg-white min-h-screen min-w-screen items-center">
      <TopBar/>
      <Outlet/>
    </section>
  </>
}

export default MainLayout
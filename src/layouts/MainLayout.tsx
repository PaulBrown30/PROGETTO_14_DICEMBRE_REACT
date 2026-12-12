import { Outlet } from "react-router"
import TopBar from "../components/TopBar"
import { useTheme } from "../context/ThemeContext"
import { cn } from "../utils/cn"



const MainLayout = () => {

  const {theme,setTheme} = useTheme()
  

  return <>
    <section className={cn("flex flex-col bg-white min-h-screen min-w-screen items-center",{
      "bg-gray-900":theme == "dark"
    })}>
      <TopBar/>
      <Outlet/>
    </section>
  </>
}

export default MainLayout
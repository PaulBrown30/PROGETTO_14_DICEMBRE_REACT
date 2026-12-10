import { useNavigate } from "react-router"
import Button from "../components/Button"


const NotFoundPage = () => {

    const navigate = useNavigate()

  return <>
    <div className="flex flex-col items-center justify-center h-screen gap-4">
        <p className="font-bold text-5xl">Page Not Found</p>
        <Button
            text="Torna alla home"
            onClick={() => navigate("/")}
            className="w-60 h-20"
        />
    </div>
  </>
}

export default NotFoundPage
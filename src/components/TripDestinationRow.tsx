import type { Destination } from "../data/Viaggio"
import { cn } from "../utils/cn";
import formatBudget from "../utils/formatBudget"
import Button from "./Button";
import type { Theme } from "../context/ThemeContext";
import { useDestination } from "../context/DestinationContext";
import { MinusCircle} from "lucide-react";


type DestinationProps = {
    data: Destination;
    country: string
    theme?: Theme,
}

const TripDestinationRow = ({data,country,theme} : DestinationProps) => {


    const {tripDestinations,setTripDestination} = useDestination()
    
    return <>
        <div className={cn("flex rounded-lg p-2 gap-6 items-center",{
            "border-gray-200":theme == "dark",
        })}>

            <div className="flex gap-4 w-80 border-b">
                <p className="w-20">{data.city}</p>
                <p className="w-20">{country}</p>
                <p className="w-20">{"" + data.nights}</p>
                <p className="w-20">{formatBudget(data.budget)}</p>
            </div>
            {/*Buttons */}
            {data.visited? 
            <div className="w-30">

            </div>
            :
                <Button
                    Icon={MinusCircle}
                    text="Rimuovi dal Viaggio"
                    theme={theme}
                    onClick={() => {
                        setTripDestination(prev => [...prev.filter(dest => dest.id != data.id)])
                        localStorage.setItem("tripDestinations",JSON.stringify([...tripDestinations.filter(dest => dest.id != data.id)]))
                    }}
                />
            }


        </div>
    </>
}

export default TripDestinationRow




const TripDestinationRowInfo = ({title,info,theme} : {title:string,info:string,theme?:Theme}) => {
  return (
    <div className={cn("border-l-3 px-2 border-gray-500 w-20",{
        "border-gray-200":theme == "dark"
    })}>
        <p className={cn("font-bold text-lg text-gray-800",{
            "text-gray-100":theme == "dark"    
        })}>{title}</p>
        <p className={cn("text-gray-700 opacity-90",{
            "text-gray-200":theme == "dark"    
        })}>{info}</p>
    </div>
  )
}


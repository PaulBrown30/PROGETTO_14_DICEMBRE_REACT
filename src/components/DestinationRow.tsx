import type { Destination } from "../data/Destination"
import { cn } from "../utils/cn";
import {Check, CheckCheckIcon, Dot, PencilIcon, Plus, Trash2} from 'lucide-react';
import formatBudget from "../utils/formatBudget"
import Button from "./Button";
import { useNavigate } from "react-router";
import type { Theme } from "../context/ThemeContext";
import { useState } from "react";
import { useDestination } from "../context/DestinationContext";


type DestinationProps = {
    data: Destination;
    country: string
    onDelete: () => Promise<void>
    theme?: Theme,
}

const DestinationRow = ({data,country,onDelete,theme} : DestinationProps) => {

    const navigate = useNavigate()
    const [isDeleting, setIsDeleting] = useState(false);

    const {tripDestinations,setTripDestination} = useDestination()
    
    async function HandelDelete(){
        setIsDeleting(true)
        onDelete()
    }

    return <>
        <div className={cn("flex border rounded-lg shadow-xl p-2 gap-6",{
            "border-gray-200":theme == "dark",
        })}>

            <div className={cn("flex items-center w-35 gap-1 justify-center bg-gray-400 rounded-lg text-white p-1",{
                "bg-green-400" : data.visited,
                "bg-gray-400 text-black":theme == "dark",
                "bg-green-500 text-white":theme == "dark" && data.visited
            })}>
                {data.visited? <CheckCheckIcon/> : <Dot/>}
                {data.visited? "Gia Visitato" : "Non Visitato"}
            </div>

            {/*Citta */}
            <DestinationRowInfo title="Citta" info={data.city} theme={theme}/>

            {/*Paese */}
            <DestinationRowInfo title="Paese" info={country} theme={theme}/>

            {/*Notti */}
            <DestinationRowInfo title="Notti" info={"" + data.nights} theme={theme}/>

            {/*Budget */}
            <DestinationRowInfo title="Budget" info={formatBudget(data.budget)} theme={theme}/>

            {/*Buttons */}
            {data.visited? 
            <div className="w-30">

            </div>
            :
            <Button
                Icon={tripDestinations.find(dest => dest.id == data.id)? Check : Plus}
                text={"Viaggio"}
                className={cn("my-2 w-30",{
                    "bg-green-400" : !!tripDestinations.find(dest => dest.id == data.id)
                })}
                theme={theme}
                disabled={data.visited || !!tripDestinations.find(dest => dest.id == data.id)}
                onClick={() => {
                    setTripDestination(prev => [...prev,data])
                    localStorage.setItem("tripDestinations",JSON.stringify([...tripDestinations,data]))
                }}
            />}

            <div className="flex flex-col gap-1">
                <Button
                    text="Modifica"
                    variant="primary"
                    theme={theme}
                    disabled = {isDeleting}
                    onClick={() => {navigate("/destination/" + data.id)}}
                    isLoading ={isDeleting}
                    Icon={PencilIcon}
                />
                <Button
                    text="Elimina"
                    variant="secondary"
                    disabled = {isDeleting}
                    onClick={HandelDelete}
                    isLoading= {isDeleting}
                    Icon={Trash2}
                />
                
            </div>
        </div>
    </>
}

export default DestinationRow




const DestinationRowInfo = ({title,info,theme} : {title:string,info:string,theme?:Theme}) => {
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


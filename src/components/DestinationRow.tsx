import type { Destination } from "../data/Viaggio"
import { cn } from "../utils/cn";
import {CheckCheckIcon, Dot, PencilIcon, Trash2} from 'lucide-react';
import formatBudget from "../utils/formatBudget"
import Button from "./Button";
import { useNavigate } from "react-router";


type DestinationProps = {
    data: Destination;
    country: string
    onDelete: () => Promise<void>
}

const DestinationRow = ({data,country,onDelete} : DestinationProps) => {

    const navigate = useNavigate()

    return <>
        <div className="flex border rounded-lg shadow-xl p-2 gap-6">

            <div className={cn("flex items-center w-35 gap-1 justify-center bg-gray-400 rounded-lg text-white p-1",{
                "bg-green-400" : data.visited
            })}>
                {data.visited? <CheckCheckIcon/> : <Dot/>}
                {data.visited? "Gia Visitato" : "Non Visitato"}
            </div>

            {/*Citta */}
            <DestinationRowInfo title="Citta" info={data.city}/>

            {/*Paese */}
            <DestinationRowInfo title="Paese" info={country}/>

            {/*Notti */}
            <DestinationRowInfo title="Notti" info={"" + data.nights}/>

            {/*Budget */}
            <DestinationRowInfo title="Budget" info={formatBudget(data.budget)}/>

            {/*Buttons */}

            <div className="flex flex-col gap-1">
                <Button
                    text="Modifica"
                    variant="primary"
                    disabled = {false}
                    onClick={() => {navigate("/destination/" + data.id)}}
                    Icon={PencilIcon}
                />
                <Button
                    text="Elimina"
                    variant="secondary"
                    disabled = {false}
                    onClick={onDelete}
                    Icon={Trash2}
                />
                
            </div>
        </div>
    </>
}

export default DestinationRow




const DestinationRowInfo = ({title,info} : {title:string,info:string}) => {
  return (
    <div className="border-l-3 px-2 border-gray-500 w-20">
        <p className="font-bold text-lg text-gray-800">{title}</p>
        <p className="text-gray-700 opacity-90">{info}</p>
    </div>
  )
}


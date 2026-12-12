import { createContext, use, useState, type Dispatch, type ReactNode, type SetStateAction } from "react";
import { type Destination } from "../data/Viaggio";



type DestinationContextType = {
    allDestinations: Destination[],
    setAllDestinations: Dispatch<SetStateAction<Destination[]>>
}


export const DestinationContext = createContext<DestinationContextType | undefined>(undefined)

type DestinationProviderProps = {
    children: ReactNode;
}

export const DestinationProvider = ({children}:DestinationProviderProps) => {
    const [allDestinations,setAllDestinations] = useState<Destination[]>([])

    return(
        <DestinationContext value={{allDestinations,setAllDestinations}}> 
            {children}
        </DestinationContext>   
    )
}

export function useDestination(){
    const context = use(DestinationContext);

    if(!context){
        throw new Error("use song deve essere usato da un componente all interno di <DestinationProvider/>")
    }
    return context;
}
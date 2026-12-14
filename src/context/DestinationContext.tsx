import { createContext, use, useState, type Dispatch, type ReactNode, type SetStateAction } from "react";
import { type Destination } from "../data/Destination";
import type { Country } from "../data/Country";



type DestinationContextType = {
    allDestinations: Destination[],
    setAllDestinations: Dispatch<SetStateAction<Destination[]>>
    tripDestinations: Destination[],
    setTripDestination: Dispatch<SetStateAction<Destination[]>>
    countries: Country[],
    setCountries: Dispatch<SetStateAction<Country[]>>
}


export const DestinationContext = createContext<DestinationContextType | undefined>(undefined)

type DestinationProviderProps = {
    children: ReactNode;
}

export const DestinationProvider = ({children}:DestinationProviderProps) => {
    const [allDestinations,setAllDestinations] = useState<Destination[]>([])
    const [countries,setCountries] = useState<Country[]>([])
    const localTripDestinations = localStorage.getItem("tripDestinations")
    const [tripDestinations,setTripDestination] = useState<Destination[]>(localTripDestinations? JSON.parse(localTripDestinations) : [] as Destination[])


    return(
        <DestinationContext value={{allDestinations,setAllDestinations,tripDestinations,setTripDestination,countries,setCountries}}> 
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
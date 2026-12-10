import { ArrowDown, ArrowLeft, Coins, Globe2,  Map, Menu, MoonIcon, Pen, Plane, Plus } from "lucide-react"
import { useEffect, useState } from "react"
import { url_backend } from "../utils/env"
import type { Country } from "../data/Country"
import Button from "./Button"
import { cn } from "../utils/cn"
import FormErrorList from "./FormErrorLIst"
import { useNavigate } from "react-router"
import { type Destination } from "../data/Viaggio"



type NewDestination = {
    values : {
        city: string,
        nights: number,
        budget: number,
        visited: boolean,
        countryId: string,
    },
    errors : {
        city: string[],
        nights: string[],
        budget: string[],
        visited: string[],
        countryId: string[],
    }
}



type DestinationFormProps = {
    destinationData?: Destination
}


const DestinationForm = ({destinationData}: DestinationFormProps) => {
    
    const defaultState = {
        values : {
            city: destinationData? destinationData.city : "",
            nights: destinationData? destinationData.nights : 0,
            budget: destinationData? destinationData.budget : 0,
            visited: destinationData? destinationData.visited : false,
            countryId: destinationData? destinationData.countryId : "",
        },
        errors : {
            city: [] as string[],
            nights: [] as string[],
            budget: [] as string[],
            visited: [] as string[],
            countryId: [] as string[],
        }
    }

    const [countries,setCountries] = useState<Country[]>([])
    const [isLoading,setIsLoading] = useState<boolean>(true)

    const [visibleCountryMenu,setVisibleCountryMenu] = useState<boolean>(false);
    const [newDestination,setNewDestination] = useState<NewDestination>(defaultState);

    const navigate = useNavigate()

    useEffect(() => {
        fetch(url_backend + "countries",{method: "GET"})
        .then(res => {return res.json()})
        .then(data => {
            console.log(data)
            setCountries(data)
            setIsLoading(false)
        })
    },[])


    async function addOrModifyDestination() {

        {/*Errori*/}
        let hasErrors = false;

        let newErrors = {
            city: [] as string[],
            nights: [] as string[],
            budget: [] as string[],
            visited: [] as string[],
            countryId: [] as string[],        
        }

        setNewDestination(prev => ({...prev,errors:newErrors}))

        {/*Errori CountryId*/}
        if(!newDestination.values.countryId){
            newErrors = {...newErrors,countryId:["Devi inserire un  Paese!"]}
            hasErrors = true
        }

        {/*Errori Citta*/}
        if(!newDestination.values.city){
            newErrors = {...newErrors,city:["Devi inserire una citta!"]}
            hasErrors = true
        }

        if(newDestination.values.city.trim().length < 2){
            newErrors = {...newErrors,city:[...newErrors.city,"La citta deve essere di almeno due caratteri!"]}
            hasErrors = true
        }

        {/*Errori Notti*/}
        if(newDestination.values.nights <= 0){
            newErrors = {...newErrors,nights:["Devi inserire almeno una notte!"]}
            hasErrors = true
        }

        {/*Errori Budget*/}
        if(newDestination.values.budget <= 0){
            newErrors = {...newErrors,budget:["Devi inserire un budget di almeno 1 euro!"]}
            hasErrors = true
        }

        {/*Errori Country*/}
        if(newDestination.values.countryId == "0"){
            newErrors = {...newErrors,countryId:["Devi selezionare un Paese!"]}
            hasErrors = true
        }

        
        if(hasErrors){
            setNewDestination(prev => ({...prev,errors:newErrors}))
            return
        } else {
            if(destinationData){
                await fetch(url_backend + "destinations/" +destinationData.id,{
                    method: "PUT",
                    body: JSON.stringify(newDestination.values),
                    headers: {"Content-Type" : "application/json"}
                })
            } else {
                await fetch(url_backend + "destinations",{
                    method: "POST",
                    body: JSON.stringify(newDestination.values),
                    headers: {"Content-Type" : "application/json"}
                })
            }
        }

        setNewDestination(defaultState)
        navigate("/")

    }
    return <>
        <form 
            className="flex flex-col p-4 gap-2 justify-center"
        >

            {/*Titolo*/}
            <div className="flex justify-center items-center gap-2 border p-2 bg-gray-200">
                <Button
                    Icon={ArrowLeft}
                    className="rounded-full p-2 text-black bg-gray-300 border"
                    onClick={() => {navigate("/")}}
                />
                <p className="text-center text-2xl font-bold text-gray-700">Aggiungi Destinazione</p>
                <Globe2/>
            </div>

            {/*Tendina per scelta Paese*/}
            <div className="flex relative justify-center">
                <Button
                    Icon={visibleCountryMenu? ArrowDown: Menu}
                    text={newDestination.values.countryId && countries.length? countries.find(country => country.id == newDestination.values.countryId)!.name: "Scegli Paese" }
                    className= {cn("w-full border border-gray-300 rounded-none text-gray-400 bg-white hover:brightness-90",{
                        "bg-emerald-400 text-white font-semibold" : newDestination.values.countryId,
                })}
                onClick={() => {setVisibleCountryMenu(prev=> !prev)}}
                />
                {!visibleCountryMenu? "" : 
                    <div className="flex absolute flex-col top-full w-60 z-5">
                        {countries.map(country => 
                            <Button
                            key={country.id}
                            text={country.name}
                            onClick={() => {
                                setVisibleCountryMenu(false)
                                setNewDestination(prev => ({...prev, values:{...prev.values,countryId:country.id}}))
                            }}
                            className={cn("border border-t-0 hover:opacity-100 hover:brightness-90 rounded-none bg-white text-gray-400",{
                                "bg-emerald-400 text-white font-bold" : newDestination.values.countryId == country.id
                            })}
                            />
                        )}
                    </div>
                }
            </div>

            {/*Errori Input Paese*/}
            {newDestination.errors.countryId.length? 
                <FormErrorList
                    errorsList={newDestination.errors.countryId}
                />
            : ""}

            {/*Input Citta*/}    
            <div className="flex gap-2 p-2 border border-gray-300 hover:brightness-80 focus-within:brightness-80">
                <Map/>
                <p className="border-r border-gray-300 pr-2 w-15">Citta</p>
                <input 
                    type="text" 
                    placeholder="Citta..."
                    className="focus:outline-none w-60"
                    value={newDestination.values.city}
                    onChange={(e) => {setNewDestination(prev => ({...prev,values: {...prev.values,city: e.target.value}}))}}
                />
            </div>

            {/*Errori Input Citta*/}
            {newDestination.errors.city.length? 
                <FormErrorList
                    errorsList={newDestination.errors.city}
                />
            : ""}

            {/*Input Notti*/}  
            <div className="flex gap-2 p-2 border border-gray-300 hover:brightness-80 focus-within:brightness-80">
                <MoonIcon/>
                <p className="border-r border-gray-300 pr-2 w-15 ">Notti</p>
                <input 
                    type="number" 
                    placeholder="Notti..."
                    className="focus:outline-none w-60"
                    value={newDestination.values.nights}
                    onChange={(e) => {setNewDestination(prev => ({...prev,values: {...prev.values,nights: +e.target.value}}))}}
                />
            </div>

            {/*Errori Input Notti*/}
            {newDestination.errors.nights.length? 
                <FormErrorList
                    errorsList={newDestination.errors.nights}
                />
            : ""}

            {/*Input Budget*/} 
            <div className="flex gap-2 p-2 border border-gray-300 hover:brightness-80 focus-within:brightness-80">
                <Coins/>
                <p className="border-r border-gray-300 pr-2 w-15">Budget</p>
                <input 
                    type="number" 
                    placeholder="Budget..."
                    className="focus:outline-none w-60"
                    value={newDestination.values.budget}
                    onChange={(e) => {setNewDestination(prev => ({...prev,values: {...prev.values,budget: +e.target.value}}))}}
                />
            </div>

            {/*Errori Input Budget*/}
            {newDestination.errors.budget.length? 
                <FormErrorList
                    errorsList={newDestination.errors.budget}
                />
            : ""}

            {/*Input Visitato: solo con valori gia inseriti*/} 
            {!destinationData? "" :<div className="flex gap-2 p-2 border border-gray-300 hover:brightness-80">
                <Plane/>
                <p className="border-r border-gray-300 pr-2 w-15">Visitato</p>
                <input 
                    type="checkbox" 
                    className="focus:outline-none w-60"
                    checked={newDestination.values.visited}
                    onChange={(e) => {setNewDestination(prev => ({...prev,values: {...prev.values,visited: e.target.checked}}))}}
                />
            </div>}

            <Button
                text= {destinationData? "Modifica":"Conferma"}
                Icon={destinationData? Pen : Plus}
                className="font-bold"
                onClick={() => {addOrModifyDestination()}}
            />

        </form>
    </>
}

export default DestinationForm


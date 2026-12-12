import { ArrowDown, ArrowLeft, Coins, Globe2,  Loader2,  Map, Menu, MoonIcon, Pen, Plane, Plus } from "lucide-react"
import { useEffect, useState } from "react"
import { url_backend } from "../utils/env"
import type { Country } from "../data/Country"
import Button from "./Button"
import { cn } from "../utils/cn"
import FormErrorList from "./FormErrorLIst"
import { useNavigate } from "react-router"
import { type Destination } from "../data/Viaggio"
import { useDestination } from "../context/DestinationContext"
import { useTheme } from "../context/ThemeContext"
import FormInputAndErrors from "./FormInputAndErrors"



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

    const {theme,setTheme} = useTheme()
    const [countries,setCountries] = useState<Country[]>([])
    const [isLoading,setIsLoading] = useState<boolean>(true)
    const [isSumbitting, setIsSubmitting] = useState<boolean>(false)

    const [visibleCountryMenu,setVisibleCountryMenu] = useState<boolean>(false);
    const [newDestination,setNewDestination] = useState<NewDestination>(defaultState);

    const {allDestinations,setAllDestinations} = useDestination()

    const navigate = useNavigate()

    useEffect(() => {
        fetch(url_backend + "countries",{method: "GET"})
        .then(res => {return res.json()})
        .then(data => {
            console.log(data)
            setCountries(data)
        }).then(() => 
            setIsLoading(false)
        )
    },[])


    function isUsedName(newDestinationCity: string):boolean{
        return !!allDestinations.find(destination => destination.city.toLowerCase() == newDestinationCity.toLowerCase())
    }

    async function addOrModifyDestination() {

        setIsSubmitting(true)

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

        if(isUsedName(newDestination.values.city) && newDestination.values.city != destinationData?.city){
            newErrors = {...newErrors,city:[...newErrors.city,"La citta \"" + newDestination.values.city + "\" è gia nella lista!"]}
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
            setIsSubmitting(false)
            return
        } else {
            if(destinationData){
                await fetch(url_backend + "destinations/" +destinationData.id,{
                    method: "PUT",
                    body: JSON.stringify(newDestination.values),
                    headers: {"Content-Type" : "application/json"}
                })
                .then(res => res.json())
                .then(data => setAllDestinations(prev =>  [...prev.map(destination => destination.id == destinationData.id?data: destination )]))
            } else {
                await fetch(url_backend + "destinations",{
                    method: "POST",
                    body: JSON.stringify(newDestination.values),
                    headers: {"Content-Type" : "application/json"}
                })
                .then(res => res.json())
                .then(data => setAllDestinations(prev =>  [...prev,data]))
            }
        }

        setNewDestination(defaultState)
        navigate("/")

    }
    return <>
        <form 
            className="flex flex-col mt-4 gap-2 justify-center"
        >
            {/*Titolo*/}
            <div className="flex justify-center items-center gap-2 border p-4 bg-gray-200">
                <Button
                    Icon={ArrowLeft}
                    className="rounded-full p-2 text-black bg-gray-300 border"
                    onClick={() => {navigate("/")}}
                />
                <p className="text-center text-2xl font-bold text-gray-700">Aggiungi Destinazione</p>
                <Globe2/>
            </div>

            {isLoading? 
            <div className="flex mt-52 w-full justify-center">
                <Loader2 className={cn("animate-spin size-10",{
                    "text-white" : theme == "dark"
                })}/>
            </div>:
            <div className="flex flex-col gap-2 justify-center">
                {/*Tendina per scelta Paese*/}
                <div className="flex relative justify-center">
                    <Button
                        Icon={visibleCountryMenu? ArrowDown: Menu}
                        text={newDestination.values.countryId && countries.length? countries.find(country => country.id == newDestination.values.countryId)!.name: "Scegli Paese" }
                        className= {cn("w-full border font-bold border-gray-300 rounded-none text-gray-400 bg-white hover:brightness-90",{
                            "bg-emerald-400 text-white " : newDestination.values.countryId,
                            "text-black" : theme == "dark" && newDestination.values.countryId,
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
    
    
                {/*Citta*/}  
                <FormInputAndErrors
                    text="Citta"
                    value={newDestination.values.city}
                    Icon={Map}
                    onClick={(e) => {setNewDestination(prev => ({...prev,values: {...prev.values,city: e.target.value}}))}}
                    errors={newDestination.errors.city}
                    theme={theme}
                /> 
    
                {/*Notti*/}  
                <FormInputAndErrors
                    text="Notti"
                    value={newDestination.values.nights}
                    Icon={MoonIcon}
                    onClick={(e) => {setNewDestination(prev => ({...prev,values: {...prev.values,nights: +e.target.value}}))}}
                    errors={newDestination.errors.nights}
                    theme={theme}
                />     
    
                {/*Budget*/}  
                <FormInputAndErrors
                    text="Budget"
                    value={newDestination.values.budget}
                    Icon={Coins}
                    onClick={(e) => {setNewDestination(prev => ({...prev,values: {...prev.values,budget: +e.target.value}}))}}
                    errors={newDestination.errors.budget}
                    theme={theme}
                />     
    
    
                {/*Input Visitato: solo con valori gia inseriti*/} 
                {!destinationData? "" :<div className={cn("flex gap-2 p-2 border border-gray-300 hover:brightness-80",{
                    "text-gray-200 hover:brightness-70" : theme == "dark"
                })}>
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
                    theme={theme}
                    isLoading={isSumbitting}
                    className="font-bold"
                    onClick={() => {addOrModifyDestination()}}
                />
            </div>}

        </form>
    </>
}

export default DestinationForm


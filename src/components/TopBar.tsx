import { useEffect, useState } from "react"
import { url_backend } from "../utils/env"
import { useDestination } from "../context/DestinationContext"
import { useTheme } from "../context/ThemeContext"
import Button from "./Button"
import { cn } from "../utils/cn"
import { ArrowBigDownDash, ArrowBigUpDash, Divide, Loader2,  Moon, Sun } from "lucide-react"
import formatBudget from "../utils/formatBudget"
import TripDestinationRow from "./TripDestinationRow"
import { data } from "react-router"



const TopBar = () => {

  const {allDestinations,setAllDestinations,tripDestinations,setTripDestination,countries,setCountries} = useDestination()
  const {theme,setTheme} = useTheme()
  const [isLoading,setIsLoading] = useState<boolean>(true)
  const [showDetails,setShowDetails] = useState(false)

  useEffect(() => {
    fetch(url_backend + "destinations")
    .then(res =>  res.json())
    .then(data => {
      setAllDestinations(data)
    })
    fetch(url_backend + "countries")
      .then(res =>  res.json())
      .then(data => {
        setCountries(data)
      })
      .then(() => setIsLoading(false)
    )
  },[])

  function totalBudget():number{
    let sum = 0;
    sum = tripDestinations.reduce((acc,destination ) => acc + destination.budget,0)
    return sum
  }

  function totalNights():number{
    let sum = 0;
    sum = tripDestinations.reduce((acc,destination ) => acc + destination.nights,0)
    return sum
  }

  return (
    <div className={cn("flex h-36 sticky top-0 z-10 bg-emerald-200 w-full justify-center items-center",{
      "bg-gray-800": theme == "dark"
    })}>

      <div className={cn("flex flex-col p-2 gap-2 bg-gray-100 border border-gray-300 items-center relative",{
        "bg-gray-900 text-white": theme == "dark"
      })}>
          <div className={cn("flex justify-around w-200 items-center ")}>
  
            <p className="font-bold text-3xl px-2 h-full border-r-2">Prossimo Viaggio</p>
            <div className="flex gap-8">
              <div className="">
                <p className="text-2xl font-bold">Budget Totale:</p>
                {isLoading? <Loader2 className="animate-spin"/>: <p>{formatBudget(totalBudget())}</p>}
              </div>
      
              <div className="">
                <p className="text-2xl font-bold">Notti Totali:</p>
                {isLoading? <Loader2 className="animate-spin"/> : <p>{totalNights()}</p>}
              </div>
            </div>
  
            <div className={"flex bg-gray-100"}>
              <Button 
                className={cn("p-2 border border-gray-300 rounded-none bg-white text-black",{
                  "bg-emerald-400 text-white hover:opacity-100 hover:cursor-default" : theme == "light"
                })}
                Icon={Sun}
                onClick={() => {
                  setTheme("light")
                  localStorage.setItem("theme","light")
                }}
              />
              <Button 
                className={cn("p-2 border border-gray-300 rounded-none bg-white text-black",{
                  "bg-gray-800 text-white hover:opacity-100 hover:cursor-default" : theme == "dark"
                })}
                Icon={Moon}
                onClick={() => {
                  setTheme("dark")
                  localStorage.setItem("theme","dark")
                }}
              />
            </div>
  
  
          </div>


          <Button
            Icon={showDetails? ArrowBigUpDash : ArrowBigDownDash}
            text={showDetails? "Nascondi Dettagli" :"Mostra Dettagli"}
            theme={theme}
            className={cn("w-full font-bold",{
              "bg-emerald-400  shadow-[inset_0_2px_8px_rgba(0,0,0,0.4)]" : showDetails 
            })}
            onClick={
              () => setShowDetails(prev => !prev)
            }
          />

      {!showDetails || !tripDestinations.length? "" : <div className={cn("absolute top-[calc(100%+6px)] flex flex-col w-full bg-gray-100 border border-gray-300 items-center",{
        "bg-gray-900 text-white": theme == "dark"
      })}>
        {tripDestinations.map(dest => 
        <TripDestinationRow
          key={dest.id}
          data={dest}
          theme={theme}
          country={countries.find(country => (dest.countryId == country.id))!.name}
        />)}
      </div>}

      </div>


    </div>
  )
}

export default TopBar
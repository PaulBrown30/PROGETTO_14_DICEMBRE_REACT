import { useEffect, useRef, useState } from "react"
import type { Destination } from "../data/Viaggio"
import { url_backend } from "../utils/env"
import DestinationRow from "../components/DestinationRow"
import { ArrowLeftIcon, ArrowRightIcon, ArrowUpDown, Filter, FilterXIcon, Frown, HeartCrack, Loader2, Plus, Search, X } from "lucide-react"
import type { Country } from "../data/Country"
import { useNavigate, useSearchParams } from "react-router"
import Button from "../components/Button"
import { cn } from "../utils/cn"
import { useDestination } from "../context/DestinationContext"
import { useTheme } from "../context/ThemeContext"

type SortOption = "Citta" | "Budget" | "";

const DestinationListPage = () => {

  const {theme,setTheme} = useTheme()
  const {allDestinations,setAllDestinations,tripDestinations,setTripDestination} = useDestination()

  const [destinations,setDestinations] = useState<Destination[]>([])
  const [countries,setCountries] = useState<Country[]>([])
  const [isLoading,setIsLoading] = useState<boolean>(true)

  const [searchParams, setSearchParams] = useSearchParams();
  const [searchCity,setSearchCity] = useState<string>(searchParams.get("city") || "");
  const [searchCountry,setSearchCountry] = useState<string>(searchParams.get("country") || "");
  const [sortOrder,setSortOrder] = useState<SortOption>(searchParams.get("sortOrder") as SortOption || "");
  const [page,setPage] = useState<number>(1)
  const [totalPages,setTotalPages] = useState<number>(1)

  const [visibleCountryMenu,setVisibleCountryMenu] = useState<boolean>(false);
  const [visibleSortMenu,setVisibleSortMenu] = useState<boolean>(false);
  const navigate = useNavigate()

  const debounce = useRef<ReturnType<typeof setTimeout>>(undefined)

  useEffect(() => {
    fetch(url_backend + "countries",{method: "GET"})
    .then(res => {return res.json()})
    .then(data => {
      console.log(data)
      setCountries(data)
    }).then(()=> {
      }
    )
  },[])


  useEffect(() => {
    handleSearch()
  },[searchCountry,sortOrder,page])

  useEffect(() => {
    clearTimeout(debounce.current)
    debounce.current = setTimeout(() => {
      handleSearch()
    }, 400);
  },[searchCity])



  async function handleSearch(e?: React.SubmitEvent<HTMLFormElement>){

    setIsLoading(true)
    e?.preventDefault();
    let params = {}
    if(searchCity){
      params = {...params, "city":searchCity}
    }
    if(searchCountry){
      params = {...params,"country":searchCountry}
    }
    if(sortOrder){
      params = {...params,"sortOrder": sortOrder}
    }
    setSearchParams(params)

    const whereClause = {
      city: { startsWith: searchCity} ,
      countryId: { contains: searchCountry} 
    }; 

    let sortField = ""
    if(sortOrder === "Citta"){
      sortField = "city"
    } else if(sortOrder === "Budget"){
      sortField = "budget"
    }

    fetch(url_backend + "destinations?_where=" + 
      encodeURIComponent(JSON.stringify(whereClause)) +
      "&_sort=" + sortField +
      "&_page=" + page + "&_per_page=" + 10
    ,{method: "GET"})
    .then(res => {return res.json()})
    .then(res => {
      console.log(res.data)
      setDestinations(res.data)
      setTotalPages(res.pages)
    })
    .then(() => {
      setIsLoading(false)
    })
  }

    async function onDelete(destinationId: string){
      fetch(url_backend + "destinations/" + destinationId, {method: "DELETE"})
      .then(() => {
        handleSearch()
        setAllDestinations(prev => [...prev.filter(destination => destination.id != destinationId)])
        setTripDestination(prev => [...prev.filter(destination => destination.id != destinationId)])
        localStorage.setItem("tripDestinations",JSON.stringify([...tripDestinations.filter(dest => dest.id != destinationId)]))
      })
      .then(() => {
        setIsLoading(false)
      })
    }


  return <div className="flex flex-col items-center w-full gap-4">
    
    <div className="flex gap-2 mt-2">

      {/*Barra di Ricerca citta*/}
      <form 
        className="flex gap-2 border border-gray-300 px-2 py-1 rounded-3xl"
      >
        <div 
          className={cn("bg-blue-400 p-2 rounded-full text-white",{
            "text-black bg-white" : theme == "dark",
            "bg-red-400 hover:opacity-80 hover:cursor-pointer": searchCity,
          })}
          onClick={() => setSearchCity("")}
        >
          {searchCity? <X/>: <Search/> }
        </div>
        <input 
          type="text" 
          placeholder="Citta..." 
          className={cn("focus:outline-none w-60",{
            "text-white" : theme == "dark"
          })}
          value={searchCity}
          onChange={(e) => setSearchCity(e.target.value)}
        />
      </form>


      {/*Tendina per scelta Ordinamento*/}
      <div className="flex relative">
        <Button
          Icon={ArrowUpDown}
          isLoading = {isLoading}
          text={sortOrder? sortOrder: "Ordina"}
          theme={theme}
          className= {cn("w-45 font-bold",{
            "bg-emerald-400 shadow-[inset_0_2px_8px_rgba(0,0,0,0.4)]" : sortOrder
          })}
          onClick={() => {setVisibleSortMenu(prev=> !prev)}}
        />
        {!visibleSortMenu? "" : <div className="flex absolute flex-col top-full w-full z-5">
          {["Citta","Budget"].map(filter => 
            <Button
              key={filter}
              text={filter}
              Icon={sortOrder == filter? FilterXIcon: undefined}
              theme={theme}
              onClick={() => {
                setVisibleSortMenu(false)
                if(sortOrder == filter){
                  setSortOrder("")
                } else {
                  setSortOrder(filter as SortOption)
                }
              }}
              className={cn("border hover:opacity-100 hover:brightness-120",{
                  "bg-emerald-400 shadow-[inset_0_2px_8px_rgba(0,0,0,0.4)] hover:brightness-110" : sortOrder == filter
              })}
            />
          )}
        </div>}
      </div>



      {/*Tendina per scelta Paese*/}
      <div className="flex relative">
        <Button
          Icon={Filter}
          isLoading = {isLoading}
          text={searchCountry && countries.length? countries.find(country => country.id == searchCountry)!.name: "Filtra" }
          theme={theme}
          className= {cn("w-40 font-bold ",{
            "bg-emerald-400 shadow-[inset_0_2px_8px_rgba(0,0,0,0.4)]" : searchCountry
          })}
          onClick={() => {setVisibleCountryMenu(prev=> !prev)}}
        />
        {!visibleCountryMenu? "" : <div className="flex absolute flex-col top-full w-full z-5">
          {countries.map(country => 
            <Button
              key={country.id}
              text={country.name}
              theme={theme}
              Icon={searchCountry == country.id? FilterXIcon : undefined}
              onClick={() => {
                setVisibleCountryMenu(false)
                if(searchCountry == country.id){
                  setSearchCountry("")
                } else {
                  setSearchCountry(country.id)
                }
              }}
              className={cn("border hover:opacity-100 hover:brightness-120",{
                "bg-emerald-400 shadow-[inset_0_2px_8px_rgba(0,0,0,0.4)] hover:brightness-110" : searchCountry == country.id,
              })}
            />
          )}
        </div>}
      </div>


      {/*Add Button*/}
      <Button
        Icon={Plus}
        theme={theme}
        onClick={() => {navigate("/destination/new")}}
      />

    </div>

    {/*Cambia pagina risultati (10 per pagina)*/}
    <div className="flex justify-center gap-2">
      <Button
        disabled= {page-1 == 0}
        Icon={ArrowLeftIcon}
        text="Pagina Precedente"
        className=" bg-gray-100 text-black rounded-none border hover:brightness-90 disabled:hover:brightness-100"
        onClick={() => setPage(prev => prev-1)}
      />
      {[page-1 , page, page + 1].map((newPageNumber) => 
        newPageNumber <= 0 || newPageNumber > totalPages ? 
        <Button
          key={newPageNumber}
          disabled = {true}
          className={"py-4 px-5 rounded-none text-black border bg-gray-400 hover:cursor-default"}
        />
        :
        <Button
          key={newPageNumber}
          text={newPageNumber + ""}
          onClick={() => setPage(newPageNumber)}
          disabled = {newPageNumber == page}
          className={cn("p-2 px-4 rounded-none text-black border  bg-gray-100 hover:brightness-90",{
            "bg-emerald-400 hover:cursor-default": newPageNumber == page,
          })}
        />
      )}
      <Button
        disabled= {page+1 > totalPages}
        Icon={ArrowRightIcon}
        swapIconText = {true}
        text="Pagina Successiva"
        className=" bg-gray-100 text-black rounded-none border hover:brightness-90 disabled:hover:brightness-100"
        onClick={() => setPage(prev => prev + 1)}
      />
    </div>


    {/*Lista Destinazioni*/}
    <div>
      {isLoading? 
      <Loader2 className={cn("animate-spin size-10",{
        "text-white" : theme == "dark"
      })}/> 
      : (!destinations.length? 
        <div className={cn("flex justify-center items-center gap-2 text-black text-2xl p-2 border border-gray-300",{
          "text-gray-200" : theme == "dark"
        })}>
          <Frown/>
          {"Nessun Risultato"}
          <HeartCrack/>
        </div> 
      
        :<div className="flex flex-col gap-2 p-2 ">
          {destinations.map(destination => 
            <DestinationRow 
              key={destination.id} 
              data={destination} 
              theme = {theme}
              country={countries.find(country => (destination.countryId == country.id))!.name}
              onDelete={() => onDelete(destination.id)}
            />)}
      </div>)}
    </div>




  </div>
}

export default DestinationListPage
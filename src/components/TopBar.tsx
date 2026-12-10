import { useEffect } from "react"
import { url_backend } from "../utils/env"
import { useDestination } from "../context/DestinationContext"



const TopBar = () => {

  const {destinations,setDestinations} = useDestination()

  useEffect(() => {
    fetch(url_backend + "destinations")
    .then(res =>  res.json())
    .then(data => {
      setDestinations(data)
    })
  },[])

  function totalBudget():number{
    let sum = 0;
    sum = destinations.reduce((acc,destination ) => acc + destination.budget,0)
    return sum
  }

  return (
    <div className="flex h-30 sticky top-0 z-10 bg-cyan-700 w-full justify-center items-center">
        <p className="">
          {totalBudget()}
        </p>

    </div>
  )
}

export default TopBar
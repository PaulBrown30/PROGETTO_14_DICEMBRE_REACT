import { useNavigate, useParams } from "react-router";
import DestinationForm from "../components/DestinationForm"
import { url_backend } from "../utils/env"
import { useEffect, useState } from "react";
import type { Destination } from "../data/Viaggio";
import NotFoundPage from "./NotFoundPage";


const ModifyDestinationPage = () => {
  
  const { id } = useParams<string>();
  const [editingDestination,setEditingDestination] = useState<Destination>()

  const navigate = useNavigate()


  useEffect(() => {
    fetch(url_backend + "destinations/" + id)
    .then(res => {  
      if(!res.ok){
        navigate("/destinationNotFound/" + id)
      }
      return res.json()
    })
    .then(data => setEditingDestination(data))
    .catch(() => {
    })
  },[id])


  
  return <>
    {!editingDestination? "" :
      <DestinationForm
      destinationData={editingDestination}
    />}
  </>
}

export default ModifyDestinationPage
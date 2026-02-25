import { useEffect,useState } from "react"
import { getMeals } from "../services/mealService"
import Card from "../components/Card"

export default function Meals(){

  const [meals,setMeals]=useState([])
  const [loading,setLoading]=useState(true)

  useEffect(()=>{
    getMeals().then(data=>{
      setMeals(data)
      setLoading(false)
    })
  },[])

  if(loading)
    return <p className="animate-pulse text-center">Loading meals...</p>

  return(
    <div className="grid md:grid-cols-3 gap-6">
      {meals.map(m=>(
        <Card key={m.id} meal={m}/>
      ))}
    </div>
  )
}
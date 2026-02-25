import { createContext, useState, useEffect } from "react"

export const CartContext = createContext()

export function CartProvider({ children }){
  const [cart,setCart] = useState(JSON.parse(localStorage.getItem("cart"))||[])

  useEffect(()=>{
    localStorage.setItem("cart", JSON.stringify(cart))
  },[cart])

  const add = item => {
    setCart(prev=>{
      const exist = prev.find(i=>i.id===item.id)
      if(exist) return prev.map(i=>i.id===item.id?{...i, qty:i.qty+1}:i)
      return [...prev, {...item, qty:1}]
    })
  }

  const remove = id => setCart(prev => prev.filter(i=>i.id!==id))
  const total = cart.reduce((a,c)=>a+c.price*c.qty,0)
  const count = cart.reduce((a,c)=>a+c.qty,0)

  return(
    <CartContext.Provider value={{cart,add,remove,total,count}}>
      {children}
    </CartContext.Provider>
  )
}
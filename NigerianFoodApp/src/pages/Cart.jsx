import { useCart } from "../hooks/useCart"
import { Link } from "react-router-dom"

export default function Cart(){

  const { cart,remove,total } = useCart()

  if(!cart.length)
    return <p className="text-center text-gray-500">Your cart is empty</p>

  return(
    <div className="space-y-6">

      {cart.map(item=>(
        <div key={item.id}
          className="flex justify-between items-center border p-4 rounded">

          <div>
            <h2 className="font-semibold">{item.title}</h2>
            <p className="text-sm text-gray-500">
              Qty: {item.qty}
            </p>
          </div>

          <div className="flex gap-4 items-center">
            <span>₦{item.price*item.qty}</span>

            <button
              onClick={()=>remove(item.id)}
              className="text-red-500">
              Remove
            </button>
          </div>

        </div>
      ))}

      <div className="text-right space-y-4">
        <h2 className="text-2xl font-bold">Total ₦{total}</h2>

        <Link to="/checkout" className="btn-primary">
          Proceed to Checkout
        </Link>
      </div>

    </div>
  )
}
import { useState } from "react"
import { useCart } from "../hooks/useCart"
import toast from "react-hot-toast"
import { useNavigate } from "react-router-dom"

export default function Checkout() {
  const { cart, total } = useCart()
  const navigate = useNavigate()

  const [form, setForm] = useState({
    name: "",
    address: "",
    phone: ""
  })

  // Handle input changes
  const handleChange = e => {
    const { name, value } = e.target
    setForm(prev => ({ ...prev, [name]: value }))
  }

  // Form submit
  const handleSubmit = e => {
    e.preventDefault()

    // Basic validation
    if (!form.name || !form.address || !form.phone) {
      toast.error("Please fill in all fields")
      return
    }

    if (!cart.length) {
      toast.error("Your cart is empty")
      return
    }

    // Simulate order placement
    toast.success("Order placed successfully!")
    // Reset form and redirect
    setForm({ name: "", address: "", phone: "" })
    navigate("/")
  }

  return (
    <div className="max-w-md mx-auto bg-white p-8 rounded shadow">
      <h1 className="text-2xl font-bold mb-6 text-center">Checkout</h1>

      <form onSubmit={handleSubmit} className="space-y-4">

        <div>
          <label className="block font-medium mb-1">Full Name</label>
          <input
            type="text"
            name="name"
            value={form.name}
            onChange={handleChange}
            placeholder="John Doe"
            className="input"
          />
        </div>

        <div>
          <label className="block font-medium mb-1">Address</label>
          <input
            type="text"
            name="address"
            value={form.address}
            onChange={handleChange}
            placeholder="123 Lagos Street"
            className="input"
          />
        </div>

        <div>
          <label className="block font-medium mb-1">Phone Number</label>
          <input
            type="tel"
            name="phone"
            value={form.phone}
            onChange={handleChange}
            placeholder="+234 800 123 4567"
            className="input"
          />
        </div>

        <div className="text-right">
          <p className="font-semibold mb-2">Total: ₦{total}</p>
          <button type="submit" className="btn-primary w-full">
            Place Order
          </button>
        </div>
      </form>
    </div>
  )
}
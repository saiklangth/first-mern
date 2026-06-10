import { useState } from "react"
import { useProductStore } from "../store/product.js"
import { toast } from "react-toastify"

const CreatePage = () => {

  const [newProduct, setNewProduct] = useState({
    name: "",
    price: "",
    image: "",
  })

  const { createProduct } = useProductStore()

  const hdlAddProduct = async () => {
    // console.log(newProduct)
    const { success, message } = await createProduct(newProduct)
    // console.log("Success:", success)
    // console.log("Message:", message)
    if (!success) {
      toast.warn(message)
    } else {
      toast.success(message)
    }
    setNewProduct({ name: "", price: "", image: "" })
  }

  return (
    <div className="hero bg-base-200 min-h-screen">
      <div className="hero-content flex-col lg:flex-row-reverse">
        <div className="text-center lg:text-left mb-4">
          <h1 className="text-5xl font-bold">Create New Product</h1>
        </div>
        <div className="card bg-base-100 w-full max-w-sm shrink-0 shadow-2xl">
          <div className="card-body">
            <fieldset className="fieldset">
              <input className="input mb-2" placeholder="Name" value={newProduct.name} onChange={(e) => setNewProduct({ ...newProduct, name: e.target.value })} />
              <input type="number" className="input mb-2" placeholder="price" value={newProduct.price} onChange={(e) => setNewProduct({ ...newProduct, price: e.target.value })} />
              <input className="input" placeholder="Image URL" value={newProduct.image} onChange={(e) => setNewProduct({ ...newProduct, image: e.target.value })} />
              <button className="btn btn-neutral mt-4" onClick={hdlAddProduct}>Add Product</button>
            </fieldset>
          </div>
        </div>
      </div>
    </div>
  )
}
export default CreatePage
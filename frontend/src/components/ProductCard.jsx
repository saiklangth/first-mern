import { FaRegTrashAlt } from "react-icons/fa";
import { FaRegEdit } from "react-icons/fa";
import { useProductStore } from "../store/product.js";
import { toast } from 'react-toastify'
import { useEffect, useRef, useState } from "react";

const ProductCard = ({ product }) => {
  const [updatedProduct, setUpdatedProduct] = useState(product)
  const modalRef = useRef(null)

  useEffect(() => {
    setUpdatedProduct(product)
  }, [product])

  const { deleteProduct, updateProduct } = useProductStore()

  const hdlDelete = async (id) => {
    const { success, message } = await deleteProduct(id)
    if (!success) {
      toast.error(message)
    } else {
      toast.success(message)
    }
  }

  const hdlUpdateProduct = async (id, updatedProduct) => {
    const { success, message } = await updateProduct(id, updatedProduct)
    if (!success) {
      toast.error(message)
    } else {
      toast.success("Update Product successfully")
    }
  }

  // console.log('updatedProduct =>', updatedProduct)

  return (
    <div className="card bg-base-100 w-96 shadow-xl hover:scale-105 transition duration-500">
      <figure>
        <img src={product.image} className="h-60 w-full object-cover" />
      </figure>
      <div className="card-body">
        <h2 className="card-title">{product.name}</h2>
        <p className="text-lg font-semibold">฿{product.price}</p>
        <div className="card-actions justify-end">
          {/* Open the modal */}
          <button className="btn btn-outline btn-info" onClick={() => modalRef.current?.showModal()}><FaRegEdit size={16} /></button>
          <dialog ref={modalRef} className="modal">
            <div className="modal-box">
              <h3 className="font-bold text-lg">Update Product</h3>
              <div className="mt-4 flex flex-col items-center gap-4">
                <input
                  name="name"
                  type="text"
                  placeholder="Name"
                  className="input w-full"
                  value={updatedProduct.name}
                  onChange={(e) => setUpdatedProduct({ ...updatedProduct, name: e.target.value })}
                />
                <input
                  name="price"
                  type="number"
                  placeholder="Price"
                  className="input w-full"
                  value={updatedProduct.price}
                  onChange={(e) => setUpdatedProduct({ ...updatedProduct, price: e.target.value })}
                />
                <input
                  name="image"
                  placeholder="Image"
                  className="input w-full"
                  value={updatedProduct.image}
                  onChange={(e) => setUpdatedProduct({ ...updatedProduct, image: e.target.value })}
                />
              </div>
              <div className="modal-action">
                <form method="dialog">
                  <button className="mx-2 btn btn-active btn-info" onClick={() => hdlUpdateProduct(product._id, updatedProduct)}>Update</button>
                  <button className="btn">Close</button>
                </form>
              </div>
            </div>
          </dialog>
          <button className="btn btn-outline btn-error" onClick={() => hdlDelete(product._id)}><FaRegTrashAlt size={16} /></button>
        </div>
      </div>
    </div>
  )
}
export default ProductCard
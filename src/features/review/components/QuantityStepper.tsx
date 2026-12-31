

import { Minus, Plus } from "lucide-react";
import { useBundle } from "../../../hooks/useBundle";


export default function QuantityStepper({ item }) {



  const { state, dispatch } = useBundle();
  return (

    <div className="quantity">
      <button disabled={item.product.isRequired ? true:false} className={item.quantity>0 && !item.product.isRequired ?"active-quantity-btn quantity-btn":" quantity-btn inactive-quantity-btn"} onClick={() =>
        dispatch({
          type: "DECREMENT",
          variantId: item.variant.id,
        })
      }>
        <Minus />
      </button>
      <span className="px-2 py-1"> {item.quantity} </span>
      
      <button disabled={item.product.isRequired ? true :false} className=  {item.product.isRequired==true ?"inactive-quantity-btn quantity-btn":" quantity-btn active-quantity-btn"} onClick={() =>
        dispatch({
          type: "INCREMENT",
          variantId: item.variant.id,
        })
      }>
        <Plus />
      </button>

    </div>
  )
}
import { useMemo } from "react";

import { getSelectedProducts } from "../utils/bundleCalculations";
import { useBundle } from "./useBundle";
import { getCategoryQuantities } from "../utils/bundleHelpers";
function roundToTwo(num: number): number {
  return Math.round((num + Number.EPSILON) * 100) / 100;
}
export function useBundleSummary() {
  const { state } = useBundle();

  const selectedProducts = useMemo(
    () => getSelectedProducts(state),
    [state]
  );

  const groupedProducts = useMemo(() => {
    return {
      cameras: selectedProducts.filter(
        (item) => item.product.category === "cameras"
      ),

      sensors: selectedProducts.filter(
        (item) => item.product.category === "sensors"
      ),

      accessories: selectedProducts.filter(
        (item) => item.product.category === "accessories"
      ),

      plan: selectedProducts.filter(
        (item) => item.product.category === "plan"
      ),
    };
  }, [selectedProducts]);

  const categoryQuantities = useMemo(
    () => getCategoryQuantities(selectedProducts),
    [selectedProducts]
  );

  const totalSelected = useMemo(() => {

    let totalAfter = 0;
    let totalBefore = 0;
    let saving = 0;

    for (const item of selectedProducts) {
      totalAfter = totalAfter + (item.variant.price * item.quantity);
      if(item.variant.compareAtPrice){

        totalBefore = totalBefore + (item.variant.compareAtPrice * item.quantity);
      }
      else{
        totalBefore = totalBefore + (item.variant.price * item.quantity);
      }
    }

    saving = totalBefore - totalAfter;

    return { "totalBefore": roundToTwo(totalBefore), "totalAfter": roundToTwo(totalAfter), "saving": roundToTwo(saving) }


  }, [selectedProducts])
  return { selectedProducts, groupedProducts, totalSelected, categoryQuantities };

  
  
}
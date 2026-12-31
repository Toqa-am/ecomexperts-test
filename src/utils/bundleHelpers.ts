import type {
    ProductVariant,
    SelectedBundleItem,
  } from "../types/bundle.types";
  
  export function createBundleItem(
    product,
    variant: ProductVariant,
    quantity: number
  ): SelectedBundleItem {
    return {
      product,
      variant,
      quantity,
      lineTotal: variant.price * quantity,
      compareAtLineTotal:
        (variant.compareAtPrice ?? variant.price) * quantity,
    };
  };

  export function getCategoryQuantities(
    selectedProducts: SelectedBundleItem[]
  ) {
    return {
      cameras: selectedProducts
        .filter((item) => item.product.category === "cameras")
        .reduce((total, item) => total + item.quantity, 0),
  
      plan: selectedProducts
        .filter((item) => item.product.category === "plan")
        .reduce((total, item) => total + item.quantity, 0),
  
        accessories: selectedProducts
        .filter((item) => item.product.category === "accessories")
        .reduce((total, item) => total + item.quantity, 0),
  
      sensors: selectedProducts
        .filter((item) => item.product.category === "sensors")
        .reduce((total, item) => total + item.quantity, 0),
    };
  }
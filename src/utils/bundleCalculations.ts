import bundleConfig from "../data/dataConfig";
import type { BundleState } from "../types/bundle.types";
import { createBundleItem } from "./bundleHelpers";

export function getSelectedProducts(state: BundleState) {
  return bundleConfig.products.flatMap((product) => {
    return product.variants
      .map((variant) => {
        const quantity = state.quantities[variant.id] || 0;

        if (quantity <= 0) return null;

        return createBundleItem(product, variant, quantity);
      })
      .filter((item) => item !== null);
  });
}


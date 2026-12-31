import type { BundleState, BundleAction } from "../types/bundle.types";

export function bundleReducer(
  state: BundleState,
  action: BundleAction
): BundleState {
  switch (action.type) {
    case "INCREMENT":
      return {
        ...state,
        quantities: {
          ...state.quantities,
          [action.variantId]:
            (state.quantities[action.variantId] || 0) + 1,
        },
      };

    case "DECREMENT": {
      const currentQuantity = state.quantities[action.variantId] || 0;

      return {
        ...state,
        quantities: {
          ...state.quantities,
          [action.variantId]: Math.max(0, currentQuantity - 1),
        },
      };
    }

    case "SET_ACTIVE_STEP":
      return {
        ...state,
        activeStep: action.stepIndex,
      };

    case "SELECT_VARIANT":
      return {
        ...state,
        activeVariants: {
          ...state.activeVariants,
          [action.productId]: action.variantId,
        },
      };

    case "RESTORE_BUNDLE":
      return action.payload;

    default:
      return state;
  }
}
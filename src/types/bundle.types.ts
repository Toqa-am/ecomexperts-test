export type StepId = "cameras" | "plan" | "sensors" | "protection";

export type ProductCategory =
  | "cameras"
  | "plan"
  | "sensors"
  | "accessories";

export type BillingPeriod = "month" | "year";

export interface BundleStep {
  id: StepId;
  number: 1 | 2 | 3 | 4;
  title: string;
  category: ProductCategory;
  nextLabel: string | null;
}

export interface ProductVariant {
  id: string;
  name: string;
  price: number;
  compareAtPrice?: number;
  swatch?: string;
  image?: string;
  priceSuffix?: string;
  isFree?: boolean;
}

export interface Product {
  id: string;
  stepId: StepId;
  category: ProductCategory;
  name: string;
  description: string;
  image: string;
  learnMoreUrl?: string;
  discountBadge?: string | null;
  showInBuilder: boolean;
  isRequired?: boolean;
  billingPeriod?: BillingPeriod;
  variants: ProductVariant[];
  initialActiveVariantId: string;
}

export interface InitialBundle {
  quantities: Record<string, number>;
  activeVariants: Record<string, string>;
  activeStep: number;
}

export interface ShippingOption {
  id: string;
  name: string;
  price: number;
  compareAtPrice?: number;
  initiallyIncluded: boolean;
}

export interface BundleConfig {
  currency: string;
  steps: BundleStep[];
  products: Product[];
  initialBundle: InitialBundle;
  shipping: ShippingOption;
  _notes?: string[];
}

/** The live state managed by useReducer. */
export interface BundleState {
  quantities: Record<string, number>;
  activeVariants: Record<string, string>;
  activeStep: number;
}

export interface SelectedBundleItem {
  product: Product;
  variant: ProductVariant;
  quantity: number;
  lineTotal: number;
  compareAtLineTotal: number;
}
export interface GroupReviewProps {
  title: string;
  items: any[];
}
export type BundleAction =
  | { type: "INCREMENT"; variantId: string }
  | { type: "DECREMENT"; variantId: string }
  | { type: "SET_QUANTITY"; variantId: string; quantity: number }
  | { type: "SELECT_VARIANT"; productId: string; variantId: string }
  | { type: "SET_ACTIVE_STEP"; stepIndex: number }
  | { type: "RESTORE_BUNDLE"; payload: BundleState }
  | { type: "RESET_BUNDLE"; payload: BundleState };

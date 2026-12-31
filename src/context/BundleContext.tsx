import { createContext, useReducer } from "react";

import { bundleReducer } from "../reducer/bundleReducer";
import dataConfig from "../data/dataConfig";
import type { BundleState } from "../types/bundle.types";
import { getSystem } from "../utils/saveSystem";
const savedState = getSystem();

const initialState: BundleState =savedState?? {
  quantities: dataConfig.initialBundle.quantities,
  activeVariants: dataConfig.initialBundle.activeVariants,
  activeStep: dataConfig.initialBundle.activeStep,
};


export const BundleContext = createContext<any>(null);

export function BundleProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const [state, dispatch] = useReducer(bundleReducer, initialState);


  return (
    <BundleContext.Provider value={{ state, dispatch }}>
      {children}
    </BundleContext.Provider>
  );
}
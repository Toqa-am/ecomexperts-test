import type { BundleState } from "../types/bundle.types";

export default function saveSystem(groupedProducts:BundleState) {
    localStorage.setItem("selected", JSON.stringify(groupedProducts));
  
  }
  
  export function getSystem() {
    const savedSystem = localStorage.getItem("selected");
  
    if (!savedSystem) return null;
  
    const mySystem = JSON.parse(savedSystem);
  
  
    return mySystem;
  }



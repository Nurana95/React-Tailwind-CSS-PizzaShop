import { useContext } from "react";
import {  UseCartContext } from "./typeFilter";

export function useCartContext() {
  const context = useContext(UseCartContext);
  if (!context) throw new Error("useCategoryFilterContext must be used within a CategoryFilterProvider");
  return context;
}

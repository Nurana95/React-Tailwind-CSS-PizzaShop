import { useContext } from "react";
import { CategoryFilterContext } from "./typeFilter";

export function useCategoryFilterContext() {
  const context = useContext(CategoryFilterContext);
  if (!context) throw new Error("useCategoryFilterContext must be used within a CategoryFilterProvider");
  return context;
}

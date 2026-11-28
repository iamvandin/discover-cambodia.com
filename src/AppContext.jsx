import { createContext, useContext } from "react";

export const AppContext = createContext(null);

export function useAppContext() {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error(
      "App view components must be rendered inside AppContext.Provider",
    );
  }
  return context;
}

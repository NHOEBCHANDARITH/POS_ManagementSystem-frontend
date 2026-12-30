import usePOS from "../hooks/usePOS";
import POSStateContext from "./posStateContext";

export default function POSStateProvider({ children }) {
  const state = usePOS();
  return <POSStateContext.Provider value={state}>{children}</POSStateContext.Provider>;
}

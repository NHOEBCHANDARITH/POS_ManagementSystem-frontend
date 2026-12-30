import { useContext } from "react";
import POSStateContext from "./posStateContext";

export default function usePOSState() {
  const state = useContext(POSStateContext);
  if (!state) throw new Error("usePOSState must be used inside POSStateProvider.");
  return state;
}

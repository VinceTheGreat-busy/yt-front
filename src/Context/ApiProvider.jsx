import { createContext, useContext } from "react";
import { api } from "../Client/api";

const ApiContext = createContext(null);

export function ApiProvider({ children }) {
    return (
        <ApiContext.Provider value={api}>
            {children}
        </ApiContext.Provider>
    );
}

export function useApi() {
    return useContext(ApiContext);
}
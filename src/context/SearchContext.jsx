import { createContext,useContext,useState } from "react";


export const SearchContext = createContext(null);

export default function SearchProvider({ children }){
    let navbarItems = ["Country","Category","Search","Health"]
    let countries = [""]

    return <SearchContext.Provider value={{}}>{children}</SearchContext.Provider>
}

export function useSearch(){
    const context = useContext(SearchContext);
    return context
}
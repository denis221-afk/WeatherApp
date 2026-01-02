import React from 'react';
import { createContext, useContext, useState } from "react";

const LoadingContext = createContext(null); 
export const LoadingProvider = ({children}) => {
    const [loadding, setLoadding] = useState(true); 

    return (
        <div>
            <LoadingContext.Provider value={{loadding, setLoadding}}>
            {children}
            </LoadingContext.Provider>
        </div>
    );
};


export function useLoadding() {
    return useContext(LoadingContext); 
}
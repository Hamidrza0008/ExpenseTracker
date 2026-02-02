import { useState, createContext, useEffect } from "react";

export const entryData = createContext();


export const EntryDataProvider = ({ children }) => {
    const [entries, setEntries] = useState([]);

    useEffect(() => {
        let stored = localStorage.getItem("Transactions")
        if (stored) {
            setEntries(JSON.parse(stored));
        }
    }, [])

    useEffect(() => {
        localStorage.setItem("Transactions", JSON.stringify(entries))
    }, [entries])


    const addEntry = (newEntry) => {
        setEntries((prev) => [...prev, newEntry]);
    }

    console.log(entries)


    return (
        <entryData.Provider value={{ entries, addEntry , setEntries }}>
            {children}
        </entryData.Provider>
    )
};

import { React, useState, createContext } from 'react';
import initialVisitors from '../data/initialVisitors';

export const VisitorContext = createContext();  

export const VisitorProvider = ({ children }) => {
    const [visitors, setVisitors] = useState(initialVisitors);  

    const addVisitor = (visitor) => {
        setVisitors([...visitors, visitor]);
    };

    const editVisitor = (updatedVisitor) => {
        setVisitors(visitors.map(visitor => 
            visitor.id === updatedVisitor.id ? updatedVisitor : visitor
        ));
    }

    return (
        <VisitorContext.Provider value={{ visitors, addVisitor, editVisitor }}>
            {children}
        </VisitorContext.Provider>
    );
};
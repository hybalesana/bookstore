// BooksContext.tsx
import React, { createContext, useContext, useState, ReactNode } from "react";
import { Book } from "@/context/CartContext";

interface BooksContextType {
    books: Book[];
    loading: boolean;
    setBooksState: (books: Book[]) => void;      // <--- expose a controlled setter
    addBook: (book: Book) => void;
    updateBook: (book: Book) => void;
    deleteBook: (id: string) => void;
}

const BooksContext = createContext<BooksContextType | undefined>(undefined);

export const BooksProvider = ({ children }: { children: ReactNode }) => {
    const [books, setBooks] = useState<Book[]>([]);
    const [loading, setLoading] = useState(false);

    const setBooksState = (list: Book[]) => {
        setBooks(list);
    };

    const addBook = (book: Book) => {
        setBooks(prev => [...prev, book]);
    };

    const updateBook = (updatedBook: Book) => {
        setBooks(prev => prev.map(b => (b._id === updatedBook._id ? updatedBook : b)));
    };

    const deleteBook = (id: string) => {
        setBooks(prev => prev.filter(b => b._id !== id));
    };

    return (
        <BooksContext.Provider value={{ books, loading, setBooksState, addBook, updateBook, deleteBook }}>
            {children}
        </BooksContext.Provider>
    );
};

export const useBooks = () => {
    const context = useContext(BooksContext);
    if (!context) throw new Error("useBooks must be used within a BooksProvider");
    return context;
};

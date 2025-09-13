import React from 'react';
import { Book } from '@/context/CartContext';
import {
    AlertDialog,
    AlertDialogAction,
    AlertDialogCancel,
    AlertDialogContent,
    AlertDialogDescription,
    AlertDialogFooter,
    AlertDialogHeader,
    AlertDialogTitle,
} from '@/components/ui/alert-dialog';
import { useToast } from '@/hooks/use-toast';
import { useBooks } from "@/context/BooksContext";
interface DeleteBookDialogProps {
    book: Book | null;
    open: boolean;
    onOpenChange: (open: boolean) => void;
    // onConfirm: (bookId: string) => void;
}

export const DeleteBookDialog: React.FC<DeleteBookDialogProps> = ({
    book,
    open,
    onOpenChange,
    // onConfirm,
}) => {
    const { toast } = useToast();
    const { books = [], setBooksState, addBook, updateBook, deleteBook } = useBooks();

    const handleConfirm = async () => {
        if (book) {
            console.log('book id', book._id)
            // onConfirm(book.id);
            onOpenChange(false);

            let token = localStorage.getItem('token')
            if (!token) {
                toast({
                    title: 'wrong',
                    description: 'Something went wrong',
                    variant: "destructive",
                });
                return
            }
            let response = await fetch(`http://localhost:8000/api/books/${book._id}`, {
                method: "DELETE",
                headers: {
                    'Authorization': 'Bearer ' + token,
                    'Content-Type': 'application/json'
                },

            })
            console.log('deleted ', response.json())
            if (response.ok) {
                deleteBook(book._id)
                toast({
                    title: "Book Deleted",
                    description: `"${book.title}" has been deleted successfully`,
                    variant: "destructive",
                });
            }
            else {
                toast({
                    title: "Something Went wrong",
                    description: `"${book.title}" has Not deleted  Yet`,
                    variant: "destructive",
                });
            }


        }
    };

    if (!book) return null;

    return (
        <AlertDialog open={open} onOpenChange={onOpenChange}>
            <AlertDialogContent className="sm:max-w-[425px]">
                <AlertDialogHeader>
                    <AlertDialogTitle className="text-xl font-semibold text-destructive">
                        Delete Book
                    </AlertDialogTitle>
                    <AlertDialogDescription className="text-muted-foreground">
                        Are you sure you want to delete{' '}
                        <span className="font-semibold text-foreground">"{book.title}"</span>{' '}
                        by {book.author}? This action cannot be undone.
                    </AlertDialogDescription>
                </AlertDialogHeader>

                <div className="my-4 p-4 bg-muted rounded-lg">
                    <div className="flex gap-3">
                        <img
                            src={book.coverUrl}
                            alt={book.title}
                            className="w-12 h-16 object-cover rounded"
                        />
                        <div className="flex-1 min-w-0">
                            <h4 className="font-medium text-sm truncate">{book.title}</h4>
                            <p className="text-sm text-muted-foreground">by {book.author}</p>
                            <p className="text-sm text-muted-foreground">{book.genre}</p>
                            <p className="text-sm font-medium">${book.price.toFixed(2)}</p>
                        </div>
                    </div>
                </div>

                <AlertDialogFooter className="flex gap-2">
                    <AlertDialogCancel className="flex-1">Cancel</AlertDialogCancel>
                    <AlertDialogAction
                        onClick={handleConfirm}
                        className="flex-1 bg-destructive hover:bg-destructive/90 text-destructive-foreground"
                    >
                        Delete Book
                    </AlertDialogAction>
                </AlertDialogFooter>
            </AlertDialogContent>
        </AlertDialog>
    );
}
// export default DeleteBookDialog
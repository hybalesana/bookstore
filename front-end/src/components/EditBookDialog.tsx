import React, { useState } from 'react';
import { Book } from '@/context/CartContext';
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogFooter,
    DialogHeader,
    DialogTitle,
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { useToast } from '@/hooks/use-toast';
import { useBooks } from "@/context/BooksContext";
interface EditBookDialogProps {
    book: Book;
    open: boolean;
    onOpenChange: (open: boolean) => void;
    // onSave: (updatedBook: Book) => void;
}

export const EditBookDialog: React.FC<EditBookDialogProps> = ({
    book,
    open,
    onOpenChange,
    // onSave,
}) => {
    const [formData, setFormData] = useState<Book>(book);
    const { toast } = useToast();
    const { books = [], setBooksState, addBook, updateBook, deleteBook } = useBooks();


    const handleInputChange = (field: keyof Book, value: string | number) => {
        setFormData(prev => ({
            ...prev,
            [field]: value,
        }));
    };

    const handleSave = async () => {
        // Basic validation
        if (!formData.title || !formData.author || !formData.price) {
            toast({
                title: "Validation Error",
                description: "Please fill in all required fields",
                variant: "destructive",
            });
            return;
        }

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
            method: "PUT",
            headers: {
                'Authorization': 'Bearer ' + token,
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(formData)

        })
        let updatedBook = await response.json()
        // console.log('updated ', response)
        if (response.ok) {
            updateBook(updatedBook)
            toast({
                title: "Book Updated",
                description: `"${book.title}" has been Updated successfully`,
                // variant: "",
            });
        }
        else {
            toast({
                title: "Something Went wrong",
                description: `"${book.title}" has Not Updated  Yet`,
                variant: "destructive",
            });
        }
        // onSave(formData);
        onOpenChange(false);

        toast({
            title: "Book Updated",
            description: `"${formData.title}" has been updated successfully`,
        });
    };

    return (
        <Dialog open={open} onOpenChange={onOpenChange}>
            <DialogContent className="sm:max-w-[525px] max-h-[90vh] overflow-y-auto">
                <DialogHeader>
                    <DialogTitle className="text-xl font-semibold">Edit Book</DialogTitle>
                    <DialogDescription>
                        Update the book information below. All fields marked with * are required.
                    </DialogDescription>
                </DialogHeader>

                <div className="grid gap-4 py-4">
                    <div className="grid gap-2">
                        <Label htmlFor="title" className="text-sm font-medium">
                            Title *
                        </Label>
                        <Input
                            id="title"
                            value={formData.title}
                            onChange={(e) => handleInputChange('title', e.target.value)}
                            placeholder="Enter book title"
                        />
                    </div>

                    <div className="grid gap-2">
                        <Label htmlFor="author" className="text-sm font-medium">
                            Author *
                        </Label>
                        <Input
                            id="author"
                            value={formData.author}
                            onChange={(e) => handleInputChange('author', e.target.value)}
                            placeholder="Enter author name"
                        />
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                        <div className="grid gap-2">
                            <Label htmlFor="genre" className="text-sm font-medium">
                                Genre
                            </Label>
                            <Input
                                id="genre"
                                value={formData.genre}
                                onChange={(e) => handleInputChange('genre', e.target.value)}
                                placeholder="e.g. Fiction, Mystery"
                            />
                        </div>

                        <div className="grid gap-2">
                            <Label htmlFor="publishedYear" className="text-sm font-medium">
                                Published Year
                            </Label>
                            <Input
                                id="publishedYear"
                                type="number"
                                value={formData.publishedYear || ''}
                                onChange={(e) => handleInputChange('publishedYear', parseInt(e.target.value) || undefined)}
                                placeholder="e.g. 2023"
                            />
                        </div>
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                        <div className="grid gap-2">
                            <Label htmlFor="price" className="text-sm font-medium">
                                Price * ($)
                            </Label>
                            <Input
                                id="price"
                                type="number"
                                step="0.01"
                                value={formData.price}
                                onChange={(e) => handleInputChange('price', parseFloat(e.target.value) || 0)}
                                placeholder="0.00"
                            />
                        </div>

                        <div className="grid gap-2">
                            <Label htmlFor="stock" className="text-sm font-medium">
                                Stock Quantity
                            </Label>
                            <Input
                                id="stock"
                                type="number"
                                value={formData.stock || ''}
                                onChange={(e) => handleInputChange('stock', parseInt(e.target.value) || undefined)}
                                placeholder="e.g. 50"
                            />
                        </div>
                    </div>

                    <div className="grid gap-2">
                        <Label htmlFor="coverUrl" className="text-sm font-medium">
                            Cover Image URL
                        </Label>
                        <Input
                            id="coverUrl"
                            value={formData.coverUrl}
                            onChange={(e) => handleInputChange('coverUrl', e.target.value)}
                            placeholder="https://example.com/cover.jpg"
                        />
                    </div>

                    <div className="grid gap-2">
                        <Label htmlFor="isbn" className="text-sm font-medium">
                            ISBN
                        </Label>
                        <Input
                            id="isbn"
                            value={formData.isbn || ''}
                            onChange={(e) => handleInputChange('isbn', e.target.value)}
                            placeholder="978-0-123456-78-9"
                        />
                    </div>

                    <div className="grid gap-2">
                        <Label htmlFor="description" className="text-sm font-medium">
                            Description
                        </Label>
                        <Textarea
                            id="description"
                            value={formData.description || ''}
                            onChange={(e) => handleInputChange('description', e.target.value)}
                            placeholder="Enter book description..."
                            rows={3}
                        />
                    </div>
                </div>

                <DialogFooter className="flex gap-2">
                    <Button variant="outline" onClick={() => onOpenChange(false)}>
                        Cancel
                    </Button>
                    <Button onClick={handleSave} className="bg-gradient-gold hover:opacity-90">
                        Save Changes
                    </Button>
                </DialogFooter>
            </DialogContent>
        </Dialog>
    );
}
// export default EditBookDialog
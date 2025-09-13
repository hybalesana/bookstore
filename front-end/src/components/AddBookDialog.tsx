import React from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Button } from '@/components/ui/button';
import { Book } from '@/context/CartContext';
import { useToast } from '@/hooks/use-toast';
import { Plus } from 'lucide-react';
import { useBooks } from "@/context/BooksContext";
const bookSchema = z.object({
  title: z.string().min(1, 'Title is required'),
  author: z.string().min(1, 'Author is required'),
  genre: z.string().min(1, 'Genre is required'),
  price: z.number().min(0, 'Price must be a positive number'),
  coverUrl: z.string().url('Please enter a valid URL'),
  publishedYear: z.number().min(1000).max(new Date().getFullYear()),
  description: z.string().min(1, 'Description is required'),
  isbn: z.string().min(1, 'ISBN is required'),
  stock: z.number().min(0, 'Stock quantity must be non-negative'),
});

type BookFormData = z.infer<typeof bookSchema>;

interface AddBookDialogProps {
  onAddBook: (book: Book) => void;
}

export const AddBookDialog: React.FC = () => {
  const { books = [], setBooksState, addBook, updateBook, deleteBook } = useBooks();
  const [open, setOpen] = React.useState(false);
  const { toast } = useToast();

  const form = useForm<BookFormData>({
    resolver: zodResolver(bookSchema),
    defaultValues: {
      title: '',
      author: '',
      genre: '',
      price: 0,
      coverUrl: '',
      publishedYear: new Date().getFullYear(),
      description: '',
      isbn: '',
      stock: 0,
    },
  });

  const onSubmit = async (data: BookFormData) => {
    const newBook: Book = {
      // _id: Date.now().toString(),
      title: data.title,
      author: data.author,
      genre: data.genre,
      price: data.price,
      coverUrl: data.coverUrl,
      publishedYear: data.publishedYear,
      description: data.description,
      isbn: data.isbn,
      stock: data.stock,
    };
    let token = localStorage.getItem('token')
    if (!token) {
      toast({
        title: 'wrong',
        description: 'Something went wrong',
        variant: "destructive",
      });
      return
    }
    let response = await fetch('http://localhost:8000/api/books', {
      method: "POST",
      headers: {
        'Authorization': 'Bearer ' + token,
        'Content-Type': 'application/json'
      },
      body: JSON.stringify(newBook)
    })
    let apiResponse = await response.json()
    if (response.ok) {
      // console.log('apiResponse', apiResponse)
      addBook(apiResponse)
      toast({
        title: 'Success',
        description: 'Book added successfully!',

      });

      setOpen(false);
      form.reset();

    }
    else {
      toast({
        title: 'wrong',
        description: 'Something went wrong',
        variant: "destructive",
      });
    }



  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button>
          <Plus className="h-4 w-4 mr-2" />
          Add Book
        </Button>
      </DialogTrigger>
      <DialogContent className="max-w-md max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>Add New Book</DialogTitle>
        </DialogHeader>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
            <FormField
              control={form.control}
              name="title"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Title</FormLabel>
                  <FormControl>
                    <Input {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="author"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Author</FormLabel>
                  <FormControl>
                    <Input {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="genre"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Genre</FormLabel>
                  <FormControl>
                    <Input {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="price"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Price</FormLabel>
                  <FormControl>
                    <Input
                      type="number"
                      step="0.01"
                      {...field}
                      onChange={(e) => field.onChange(parseFloat(e.target.value))}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="coverUrl"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Cover URL</FormLabel>
                  <FormControl>
                    <Input {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="publishedYear"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Published Year</FormLabel>
                  <FormControl>
                    <Input
                      type="number"
                      {...field}
                      onChange={(e) => field.onChange(parseInt(e.target.value))}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="description"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Description</FormLabel>
                  <FormControl>
                    <Textarea {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="isbn"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>ISBN</FormLabel>
                  <FormControl>
                    <Input {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="stock"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Stock Quantity</FormLabel>
                  <FormControl>
                    <Input
                      type="number"
                      {...field}
                      onChange={(e) => field.onChange(parseInt(e.target.value))}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <div className="flex justify-end space-x-2 pt-4">
              <Button type="button" variant="outline" onClick={() => setOpen(false)}>
                Cancel
              </Button>
              <Button type="submit">Add Book</Button>
            </div>
          </form>
        </Form>
      </DialogContent>
    </Dialog>
  );
}
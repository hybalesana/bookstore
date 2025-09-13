import React, { useState, useEffect, useMemo } from 'react';
import { BookCard } from './BookCard';
import { Book } from '@/context/CartContext';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Search } from 'lucide-react';
import { useBooks } from "@/context/BooksContext";


interface BookListProps {
  showAddToCart?: boolean;
}

export const BookList: React.FC<BookListProps> = ({ showAddToCart = true }) => {
  // const [books, setBooks] = useState<Book[]>();
  // const { books, setBooksState, addBook, updateBook, deleteBook } = useBooks();
  // const [searchTerm, setSearchTerm] = useState('');
  // const [selectedGenre, setSelectedGenre] = useState<string>('all');
  // const [sortBy, setSortBy] = useState<string>('title');

  // const genres = ['all', ...Array.from(new Set(books?.map(book => book.genre)))];

  // useEffect(() => {
  //   let filteredBooks = books ?? [];

  //   // Filter by search term
  //   if (searchTerm) {
  //     filteredBooks = filteredBooks.filter(book =>
  //       book.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
  //       book.author.toLowerCase().includes(searchTerm.toLowerCase())
  //     );
  //   }

  //   // Filter by genre
  //   if (selectedGenre !== 'all') {
  //     filteredBooks = filteredBooks.filter(book => book.genre === selectedGenre);
  //   }

  //   // Sort books
  //   filteredBooks.sort((a, b) => {
  //     switch (sortBy) {
  //       case 'price-low':
  //         return a.price - b.price;
  //       case 'price-high':
  //         return b.price - a.price;
  //       case 'author':
  //         return a.author.localeCompare(b.author);
  //       case 'year':
  //         return (b.publishedYear || 0) - (a.publishedYear || 0);
  //       default:
  //         return a.title.localeCompare(b.title);
  //     }
  //   });

  //   setBooksState(filteredBooks);
  // }, [searchTerm, selectedGenre, sortBy]);

  // useEffect(() => {
  //   const getBooks = async () => {
  //     let response = await fetch('http://localhost:8000/api/books')
  //     let data = await response.json()
  //     console.log('response', data);

  //     setBooksState(data?.books)
  //   }
  //   getBooks()

  // }, [])


  const { books = [], setBooksState, addBook, updateBook, deleteBook } = useBooks();
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedGenre, setSelectedGenre] = useState<string>('all');
  const [sortBy, setSortBy] = useState<string>('title');

  // safe genres list (handle empty books)
  const genres = useMemo(() => ['all', ...Array.from(new Set(books.map(book => book.genre)))], [books]);

  // Fetch books once and put them into context (you already had this)
  useEffect(() => {
    const getBooks = async () => {
      try {
        const response = await fetch('http://localhost:8000/api/books');
        const data = await response.json();
        setBooksState(data?.books ?? []);
      } catch (err) {
        console.error('Failed to fetch books', err);
      }
    };
    getBooks();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []); // intentionally only on mount

  // Derived filtered list — DOES NOT modify context state
  const filteredBooks = useMemo(() => {
    // If there are no filter keys (empty searchTerm and "all" genre) return all books
    const noFiltersApplied = !searchTerm.trim() && (selectedGenre === 'all' || !selectedGenre);

    let result = noFiltersApplied ? [...books] : [...books];

    if (searchTerm.trim()) {
      const s = searchTerm.toLowerCase();
      result = result.filter(book =>
        book.title.toLowerCase().includes(s) ||
        book.author.toLowerCase().includes(s)
      );
    }

    if (selectedGenre && selectedGenre !== 'all') {
      result = result.filter(book => book.genre === selectedGenre);
    }

    // Sort
    result.sort((a, b) => {
      switch (sortBy) {
        case 'price-low': return a.price - b.price;
        case 'price-high': return b.price - a.price;
        case 'author': return a.author.localeCompare(b.author);
        case 'year': return (b.publishedYear || 0) - (a.publishedYear || 0);
        default: return a.title.localeCompare(b.title);
      }
    });

    return result;
  }, [books, searchTerm, selectedGenre, sortBy]);

  return (
    <div className="space-y-6">
      {/* Filters */}
      <div className="flex flex-col sm:flex-row gap-4">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-4 w-4" />
          <Input
            placeholder="Search books or authors..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="pl-10"
          />
        </div>

        <Select value={selectedGenre} onValueChange={setSelectedGenre}>
          <SelectTrigger className="w-full sm:w-48">
            <SelectValue placeholder="All Genres" />
          </SelectTrigger>
          <SelectContent>
            {genres?.map(genre => (
              <SelectItem key={genre} value={genre}>
                {genre === 'all' ? 'All Genres' : genre}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>

        <Select value={sortBy} onValueChange={setSortBy}>
          <SelectTrigger className="w-full sm:w-48">
            <SelectValue placeholder="Sort by" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="title">Title A-Z</SelectItem>
            <SelectItem value="author">Author A-Z</SelectItem>
            <SelectItem value="price-low">Price: Low to High</SelectItem>
            <SelectItem value="price-high">Price: High to Low</SelectItem>
            <SelectItem value="year">Newest First</SelectItem>
          </SelectContent>
        </Select>
      </div>

      {/* Books Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {filteredBooks?.map(book => (
          <BookCard key={book._id} book={book} showAddToCart={showAddToCart} />
        ))}
      </div>

      {filteredBooks?.length === 0 && (
        <div className="text-center py-12">
          <p className="text-muted-foreground">No books found matching your criteria.</p>
        </div>
      )}
    </div>
  );
};
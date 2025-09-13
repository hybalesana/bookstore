import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Book, useCart } from '@/context/CartContext';
import { useAuth } from '@/context/AuthContext';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent } from '@/components/ui/card';
import { Separator } from '@/components/ui/separator';
import { ArrowLeft, ShoppingCart, Star, BookOpen, Calendar, Package } from 'lucide-react';

// Mock book data (same as in BookList)
const mockBooks: Book[] = [
  {
    _id: '1',
    title: 'The Great Gatsby',
    author: 'F. Scott Fitzgerald',
    price: 12.99,
    genre: 'Classic Fiction',
    coverUrl: 'https://images.unsplash.com/photo-1543002588-bfa74002ed7e?w=400&h=600&fit=crop',
    description: 'Set in the summer of 1922, The Great Gatsby follows Nick Carraway, a young bond salesman who moves to West Egg, Long Island. There he becomes neighbors with the mysterious millionaire Jay Gatsby, who throws extravagant parties in hopes of winning back his lost love, Daisy Buchanan. Through Nick\'s eyes, we witness the tragic tale of obsession, wealth, and the American Dream in the Jazz Age.',
    isbn: '978-0-7432-7356-5',
    publishedYear: 1925,
    stock: 15
  },
  // Add other books with similar detailed descriptions...
];

const BookDetails: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { addToCart } = useCart();
  const { user } = useAuth();
  const [book, setBook] = useState<Book | null>(null);
  const [quantity, setQuantity] = useState(1);
  console.log(`book ${book}`)

  useEffect(() => {
    // In a real app, this would be an API call
    const foundBook = mockBooks.find(b => b._id === id);
    if (foundBook) {
      setBook(foundBook);
    } else {
      // If book not found in mock data, create a placeholder
      setBook({
        _id: id || '1',
        title: 'Book Title',
        author: 'Author Name',
        price: 15.99,
        genre: 'Fiction',
        coverUrl: 'https://images.unsplash.com/photo-1543002588-bfa74002ed7e?w=400&h=600&fit=crop',
        description: 'A fascinating book that will capture your imagination and transport you to another world.',
        publishedYear: 2020,
        stock: 10
      });
    }
  }, [id]);

  const handleAddToCart = () => {
    if (book) {
      addToCart(book, quantity);
    }
  };

  if (!book) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary"></div>
      </div>
    );
  }

  const canAddToCart = user && user.role === 'user';
  const canEdit = user && user.role === 'admin'

  return (
    <div className="min-h-screen bg-gradient-warm">
      <div className="container py-8">
        {/* Back button */}
        <Button
          variant="outline"
          onClick={() => navigate(-1)}
          className="mb-6"
        >
          <ArrowLeft className="h-4 w-4 mr-2" />
          Back
        </Button>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Book Cover */}
          <div className="flex justify-center">
            <div className="relative">
              <img
                src={book.coverUrl}
                alt={book.title}
                className="w-full max-w-md h-auto rounded-lg shadow-book"
              />
              <Badge
                className="absolute top-4 right-4 bg-accent text-accent-foreground"
              >
                {book.genre}
              </Badge>
            </div>
          </div>

          {/* Book Details */}
          <div className="space-y-6">
            <div>
              <h1 className="text-4xl font-bold mb-2">{book.title}</h1>
              <p className="text-xl text-muted-foreground mb-4">by {book.author}</p>

              <div className="flex items-center space-x-4 mb-4">
                <div className="flex items-center space-x-1">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="h-5 w-5 fill-accent text-accent" />
                  ))}
                  <span className="text-muted-foreground ml-2">(4.5) • 128 reviews</span>
                </div>
              </div>

              <div className="text-3xl font-bold text-primary mb-6">
                ${book.price.toFixed(2)}
              </div>
            </div>

            {/* Book Info */}
            <Card>
              <CardContent className="p-6">
                <div className="grid grid-cols-2 gap-4 text-sm">
                  {book.isbn && (
                    <div className="flex items-center space-x-2">
                      <BookOpen className="h-4 w-4 text-muted-foreground" />
                      <span className="text-muted-foreground">ISBN:</span>
                      <span>{book.isbn}</span>
                    </div>
                  )}
                  {book.publishedYear && (
                    <div className="flex items-center space-x-2">
                      <Calendar className="h-4 w-4 text-muted-foreground" />
                      <span className="text-muted-foreground">Published:</span>
                      <span>{book.publishedYear}</span>
                    </div>
                  )}
                  {book.stock && (
                    <div className="flex items-center space-x-2">
                      <Package className="h-4 w-4 text-muted-foreground" />
                      <span className="text-muted-foreground">In Stock:</span>
                      <span>{book.stock} copies</span>
                    </div>
                  )}
                </div>
              </CardContent>
            </Card>

            {/* Add to Cart */}
            {canAddToCart && (
              <Card>
                <CardContent className="p-6">
                  <div className="flex items-center space-x-4">
                    <div className="flex items-center space-x-2">
                      <span className="text-sm font-medium">Quantity:</span>
                      <div className="flex items-center">
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => setQuantity(Math.max(1, quantity - 1))}
                        >
                          -
                        </Button>
                        <span className="mx-3 font-medium">{quantity}</span>
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => setQuantity(quantity + 1)}
                        >
                          +
                        </Button>
                      </div>
                    </div>
                    <Button onClick={handleAddToCart} className="flex-1">
                      <ShoppingCart className="h-4 w-4 mr-2" />
                      Add to Cart
                    </Button>
                  </div>
                </CardContent>
              </Card>
            )}
            {canEdit && (
              <Card>
                <CardContent className="p-6">
                  <div className="flex items-center space-x-4">
                    <div className="flex items-center space-x-2">
                      <span className="text-sm font-medium"></span>
                      <div className="flex items-center">
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => setQuantity(Math.max(1, quantity - 1))}
                        >
                          -
                        </Button>
                        <span className="mx-3 font-medium">{quantity}</span>
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => setQuantity(quantity + 1)}
                        >
                          +
                        </Button>
                      </div>
                    </div>
                    <Button onClick={handleAddToCart} className="flex-1">
                      <ShoppingCart className="h-4 w-4 mr-2" />
                      Add to Cart
                    </Button>
                  </div>
                </CardContent>
              </Card>
            )}

            <Separator />

            {/* Description */}
            <div>
              <h3 className="text-xl font-semibold mb-3">About This Book</h3>
              <p className="text-muted-foreground leading-relaxed">
                {book.description}
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BookDetails;
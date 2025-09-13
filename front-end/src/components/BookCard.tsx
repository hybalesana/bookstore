// // import React from 'react';
// // import { Link } from 'react-router-dom';
// // import { Book, useCart } from '@/context/CartContext';
// // import { useAuth } from '@/context/AuthContext';
// // import { Card, CardContent } from '@/components/ui/card';
// // import { Button } from '@/components/ui/button';
// // import { Badge } from '@/components/ui/badge';
// // import { ShoppingCart, Star, FileEdit, DeleteIcon } from 'lucide-react';

// // interface BookCardProps {
// //   book: Book;
// //   showAddToCart?: boolean;
// // }

// // export const BookCard: React.FC<BookCardProps> = ({ book, showAddToCart = true }) => {
// //   const { addToCart } = useCart();
// //   const { user } = useAuth();

// //   const handleAddToCart = (e: React.MouseEvent) => {
// //     e.preventDefault();
// //     e.stopPropagation();
// //     addToCart(book);
// //   };

// //   const canAddToCart = user && user.role === 'user' && showAddToCart;
// //   const canEdit = user && user.role === 'admin'
// //   return (
// //     <Card className="group overflow-hidden transition-all duration-300 hover:shadow-book hover:-translate-y-1">
// //       <Link to={`/book/${book.id}`}>
// //         <div className="aspect-[3/4] overflow-hidden bg-muted">
// //           <img
// //             src={book.coverUrl}
// //             alt={book.title}
// //             className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
// //           />
// //         </div>
// //         <CardContent className="p-4">
// //           <div className="space-y-2">
// //             <Badge variant="secondary" className="text-xs">
// //               {book.genre}
// //             </Badge>

// //             <h3 className="font-semibold text-sm leading-tight line-clamp-2 group-hover:text-primary transition-smooth">
// //               {book.title}
// //             </h3>

// //             <p className="text-xs text-muted-foreground">
// //               by {book.author}
// //             </p>

// //             {book.publishedYear && (
// //               <p className="text-xs text-muted-foreground">
// //                 {book.publishedYear}
// //               </p>
// //             )}

// //             <div className="flex items-center space-x-1">
// //               {[...Array(5)].map((_, i) => (
// //                 <Star
// //                   key={i}
// //                   className="h-3 w-3 fill-accent text-accent"
// //                 />
// //               ))}
// //               <span className="text-xs text-muted-foreground ml-1">(4.5)</span>
// //             </div>

// //             <div className="flex items-center justify-between">
// //               <span className="text-lg font-bold text-primary">
// //                 ${book.price.toFixed(2)}
// //               </span>

// //               {canAddToCart && (
// //                 <Button
// //                   size="sm"
// //                   onClick={handleAddToCart}
// //                   className="opacity-0 group-hover:opacity-100 transition-opacity"
// //                 >
// //                   <ShoppingCart className="h-4 w-4" />
// //                 </Button>
// //               )}
// //               {canEdit && (
// //                 <div className="flex gap-4">
// //                   <Button
// //                     size="sm"
// //                     onClick={handleAddToCart}
// //                     className="opacity-0 group-hover:opacity-100 transition-opacity"
// //                   >
// //                     <FileEdit className="h-4 w-4" />
// //                   </Button>
// //                   <Button
// //                     size="sm"
// //                     onClick={handleAddToCart}
// //                     className="opacity-0 group-hover:opacity-100 transition-opacity"
// //                   >
// //                     <DeleteIcon className="h-4 w-4" />
// //                   </Button>
// //                 </div>
// //               )}
// //             </div>
// //           </div>
// //         </CardContent>
// //       </Link>
// //     </Card>
// //   );
// // };



// import React, { useState } from 'react';
// import { Link } from 'react-router-dom';
// import { Book, useCart } from '@/context/CartContext';
// import { useAuth } from '@/context/AuthContext';
// import { Card, CardContent } from '@/components/ui/card';
// import { Button } from '@/components/ui/button';
// import { Badge } from '@/components/ui/badge';
// import { ShoppingCart, Star, FileEdit, Trash2 } from 'lucide-react';
// import { EditBookDialog } from '@/components/EditBookDialog';
// import { DeleteBookDialog } from '@/components/DeleteBookDialog';

// interface BookCardProps {
//   book: Book;
//   showAddToCart?: boolean;
//   onUpdateBook?: (updatedBook: Book) => void;
//   onDeleteBook?: (bookId: string) => void;
// }

// export const BookCard: React.FC<BookCardProps> = ({
//   book,
//   showAddToCart = true,
//   onUpdateBook,
//   onDeleteBook,
// }) => {
//   const { addToCart } = useCart();
//   const { user } = useAuth();
//   const [editDialogOpen, setEditDialogOpen] = useState(false);
//   const [deleteDialogOpen, setDeleteDialogOpen] = useState(false);
//   const [bookToDelete, setBookToDelete] = useState<Book | null>(null);

//   const handleAddToCart = (e: React.MouseEvent) => {
//     e.preventDefault();
//     e.stopPropagation();
//     addToCart(book);
//   };

//   const handleEdit = (e: React.MouseEvent) => {
//     e.preventDefault();
//     e.stopPropagation();
//     setEditDialogOpen(true);
//   };

//   const handleDelete = (e: React.MouseEvent) => {
//     e.preventDefault();
//     e.stopPropagation();
//     setBookToDelete(book);
//     setDeleteDialogOpen(true);
//   };

//   const handleSaveBook = (updatedBook: Book) => {
//     onUpdateBook?.(updatedBook);
//   };

//   const handleConfirmDelete = (bookId: string) => {
//     onDeleteBook?.(bookId);
//   };

//   const canAddToCart = user && user.role === 'user' && showAddToCart;
//   const canEdit = user && user.role === 'admin';

//   return (
//     <>
//       <Card className="group overflow-hidden transition-all duration-300 hover:shadow-book hover:-translate-y-1 bg-card border-border/50">
//         <Link to={`/book/${book.id}`}>
//           <div className="aspect-[3/4] overflow-hidden bg-muted">
//             <img
//               src={book.coverUrl}
//               alt={book.title}
//               className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
//             />
//           </div>
//           <CardContent className="p-4">
//             <div className="space-y-2">
//               <Badge variant="secondary" className="text-xs bg-secondary/80">
//                 {book.genre}
//               </Badge>

//               <h3 className="font-semibold text-sm leading-tight line-clamp-2 group-hover:text-primary transition-all duration-300">
//                 {book.title}
//               </h3>

//               <p className="text-xs text-muted-foreground">
//                 by {book.author}
//               </p>

//               {book.publishedYear && (
//                 <p className="text-xs text-muted-foreground">
//                   {book.publishedYear}
//                 </p>
//               )}

//               <div className="flex items-center space-x-1">
//                 {[...Array(5)].map((_, i) => (
//                   <Star
//                     key={i}
//                     className="h-3 w-3 fill-accent text-accent"
//                   />
//                 ))}
//                 <span className="text-xs text-muted-foreground ml-1">(4.5)</span>
//               </div>

//               <div className="flex items-center justify-between">
//                 <span className="text-lg font-bold text-primary">
//                   ${book.price.toFixed(2)}
//                 </span>

//                 <div className="flex items-center gap-1">
//                   {canAddToCart && (
//                     <Button
//                       size="sm"
//                       onClick={handleAddToCart}
//                       className="opacity-0 group-hover:opacity-100 transition-all duration-300 h-8 w-8 p-0"
//                       title="Add to cart"
//                     >
//                       <ShoppingCart className="h-4 w-4" />
//                     </Button>
//                   )}

//                   {canEdit && (
//                     <>
//                       <Button
//                         size="sm"
//                         variant="outline"
//                         onClick={handleEdit}
//                         className="opacity-0 group-hover:opacity-100 transition-all duration-300 h-8 w-8 p-0"
//                         title="Edit book"
//                       >
//                         <FileEdit className="h-4 w-4" />
//                       </Button>
//                       <Button
//                         size="sm"
//                         variant="outline"
//                         onClick={handleDelete}
//                         className="opacity-0 group-hover:opacity-100 transition-all duration-300 h-8 w-8 p-0 hover:bg-destructive hover:text-destructive-foreground border-destructive/20"
//                         title="Delete book"
//                       >
//                         <Trash2 className="h-4 w-4" />
//                       </Button>
//                     </>
//                   )}
//                 </div>
//               </div>
//             </div>
//           </CardContent>
//         </Link>
//       </Card>

//       <EditBookDialog
//         book={book}
//         open={editDialogOpen}
//         onOpenChange={setEditDialogOpen}
//         onSave={handleSaveBook}
//       />

//       <DeleteBookDialog
//         book={bookToDelete}
//         open={deleteDialogOpen}
//         onOpenChange={setDeleteDialogOpen}
//         onConfirm={handleConfirmDelete}
//       />
//     </>
//   );
// }

import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Book, useCart } from '@/context/CartContext';
import { useAuth } from '@/context/AuthContext';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { ShoppingCart, Star, FileEdit, Trash2 } from 'lucide-react';
import { EditBookDialog } from '@/components/EditBookDialog';
import { DeleteBookDialog } from '@/components/DeleteBookDialog';

interface BookCardProps {
  book: Book;
  showAddToCart?: boolean;
  onUpdateBook?: (updatedBook: Book) => void;
  onDeleteBook?: (bookId: string) => void;
}

export const BookCard: React.FC<BookCardProps> = ({
  book,
  showAddToCart = true,
  onUpdateBook,
  onDeleteBook,
}) => {
  const { addToCart } = useCart();
  const { user } = useAuth();
  const [editDialogOpen, setEditDialogOpen] = useState(false);
  const [deleteDialogOpen, setDeleteDialogOpen] = useState(false);
  const [bookToDelete, setBookToDelete] = useState<Book | null>(null);

  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    addToCart(book);
  };

  const handleEdit = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setEditDialogOpen(true);
  };

  const handleDelete = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setBookToDelete(book);
    setDeleteDialogOpen(true);
  };

  // const handleSaveBook = (updatedBook: Book) => {
  //   onUpdateBook?.(updatedBook);
  // };

  // const handleConfirmDelete = (bookId: string) => {
  //   onDeleteBook?.(bookId);
  // };

  const canAddToCart = user && user.role === 'user' && showAddToCart;
  const canEdit = user && user.role === 'admin';

  return (
    <>
      <Card className="group overflow-hidden transition-all duration-300 hover:shadow-book hover:-translate-y-1 bg-card border-border/50">
        <Link to={`/book/${book._id}`}>
          <div className="aspect-[3/4] overflow-hidden bg-muted">
            <img
              src={book.coverUrl}
              alt={book.title}
              className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
            />
          </div>
          <CardContent className="p-4">
            <div className="space-y-2">
              <Badge variant="secondary" className="text-xs bg-secondary/80">
                {book.genre}
              </Badge>

              <h3 className="font-semibold text-sm leading-tight line-clamp-2 group-hover:text-primary transition-all duration-300">
                {book.title}
              </h3>

              <p className="text-xs text-muted-foreground">
                by {book.author}
              </p>

              {book.publishedYear && (
                <p className="text-xs text-muted-foreground">
                  {book.publishedYear}
                </p>
              )}

              <div className="flex items-center space-x-1">
                {[...Array(5)].map((_, i) => (
                  <Star
                    key={i}
                    className="h-3 w-3 fill-accent text-accent"
                  />
                ))}
                <span className="text-xs text-muted-foreground ml-1">(4.5)</span>
              </div>

              <div className="flex items-center justify-between">
                <span className="text-lg font-bold text-primary">
                  ${book.price.toFixed(2)}
                </span>

                <div className="flex items-center gap-1">
                  {canAddToCart && (
                    <Button
                      size="sm"
                      onClick={handleAddToCart}
                      className="opacity-0 group-hover:opacity-100 transition-all duration-300 h-8 w-8 p-0"
                      title="Add to cart"
                    >
                      <ShoppingCart className="h-4 w-4" />
                    </Button>
                  )}

                  {canEdit && (
                    <>
                      <Button
                        size="sm"
                        variant="outline"
                        onClick={handleEdit}
                        className="opacity-0 group-hover:opacity-100 transition-all duration-300 h-8 w-8 p-0"
                        title="Edit book"
                      >
                        <FileEdit className="h-4 w-4" />
                      </Button>
                      <Button
                        size="sm"
                        variant="outline"
                        onClick={handleDelete}
                        className="opacity-0 group-hover:opacity-100 transition-all duration-300 h-8 w-8 p-0 hover:bg-destructive hover:text-destructive-foreground border-destructive/20"
                        title="Delete book"
                      >
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    </>
                  )}
                </div>
              </div>
            </div>
          </CardContent>
        </Link>
      </Card>

      <EditBookDialog
        book={book}
        open={editDialogOpen}
        onOpenChange={setEditDialogOpen}
      // onSave={handleSaveBook}
      />

      <DeleteBookDialog
        book={bookToDelete}
        open={deleteDialogOpen}
        onOpenChange={setDeleteDialogOpen}
      // onConfirm={handleConfirmDelete}
      />
    </>
  );
}
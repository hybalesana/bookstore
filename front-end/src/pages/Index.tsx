import React from 'react';
import { BookList } from '@/components/BookList';
import { Button } from '@/components/ui/button';
import { ArrowRight, BookOpen, Star, Users } from 'lucide-react';

const Index = () => {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative bg-gradient-hero text-white py-20">
        <div className="absolute inset-0 bg-black/20"></div>
        <div className="container relative">
          <div className="max-w-3xl">
            <h1 className="text-5xl md:text-6xl font-bold mb-6 leading-tight">
              Discover Your Next
              <span className="block bg-gradient-accent bg-clip-text text-transparent">
                Great Read
              </span>
            </h1>
            <p className="text-xl mb-8 text-white/90">
              Explore thousands of books across every genre. From timeless classics 
              to contemporary bestsellers, find stories that inspire, educate, and entertain.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Button size="lg" variant="secondary" className="group">
                Start Browsing
                <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
              </Button>
              <Button size="lg" variant="outline" className="bg-white/10 border-white/20 text-white hover:bg-white/20">
                Best Sellers
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-secondary">
        <div className="container">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
            <div className="space-y-3">
              <div className="w-16 h-16 bg-primary rounded-full flex items-center justify-center mx-auto">
                <BookOpen className="h-8 w-8 text-primary-foreground" />
              </div>
              <h3 className="text-3xl font-bold text-primary">10,000+</h3>
              <p className="text-muted-foreground">Books Available</p>
            </div>
            <div className="space-y-3">
              <div className="w-16 h-16 bg-accent rounded-full flex items-center justify-center mx-auto">
                <Users className="h-8 w-8 text-foreground" />
              </div>
              <h3 className="text-3xl font-bold text-primary">50,000+</h3>
              <p className="text-muted-foreground">Happy Readers</p>
            </div>
            <div className="space-y-3">
              <div className="w-16 h-16 bg-primary rounded-full flex items-center justify-center mx-auto">
                <Star className="h-8 w-8 text-primary-foreground" />
              </div>
              <h3 className="text-3xl font-bold text-primary">4.9/5</h3>
              <p className="text-muted-foreground">Average Rating</p>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Books */}
      <section className="py-16">
        <div className="container">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Featured Books</h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Curated selections from our vast collection, featuring award-winning titles 
              and reader favorites across all genres.
            </p>
          </div>
          <BookList />
        </div>
      </section>
    </div>
  );
};

export default Index;

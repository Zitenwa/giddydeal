"use client";

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Lightbulb, Loader2, Tag, ArrowUpDown, DollarSign, MapPin } from 'lucide-react';
import { suggestFilters } from '@/ai/flows/filter-suggestions-llm';
import { useToast } from '@/hooks/use-toast';
import { Badge } from './ui/badge';

export function DealFilters() {
  const [suggestions, setSuggestions] = useState<string[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const { toast } = useToast();

  const handleGetSuggestions = async () => {
    setIsLoading(true);
    setSuggestions([]);
    try {
      const result = await suggestFilters({
        userPreferences: 'Loves Italian food, interested in weekend getaways',
        commonQueries: 'Happy hour, 2-for-1 deals, live music'
      });
      setSuggestions(result.suggestedFilters);
    } catch (error) {
      console.error("Failed to get filter suggestions:", error);
      toast({
        variant: "destructive",
        title: "AI Error",
        description: "Could not fetch AI filter suggestions. Please try again later.",
      })
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className='space-y-4'>
      <div className="flex flex-col space-y-4 sm:flex-row sm:space-y-0 sm:items-center sm:gap-4">
        <div className='flex flex-1 items-center gap-4'>
        <Select>
          <SelectTrigger className="w-full sm:w-[180px]">
            <div className="flex items-center gap-2">
              <Tag className="h-4 w-4" />
              <SelectValue placeholder="Category" />
            </div>
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="food">Food</SelectItem>
            <SelectItem value="entertainment">Entertainment</SelectItem>
            <SelectItem value="shopping">Shopping</SelectItem>
            <SelectItem value="wellness">Wellness</SelectItem>
          </SelectContent>
        </Select>

        <Select>
          <SelectTrigger className="w-full sm:w-[180px]">
             <div className="flex items-center gap-2">
              <ArrowUpDown className="h-4 w-4" />
              <SelectValue placeholder="Sort by" />
            </div>
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="rating">Rating</SelectItem>
            <SelectItem value="price-asc">Price: Low to High</SelectItem>
            <SelectItem value="price-desc">Price: High to Low</SelectItem>
            <SelectItem value="discount">Discount</SelectItem>
          </SelectContent>
        </Select>
        </div>

        <Button onClick={handleGetSuggestions} disabled={isLoading} className="w-full sm:w-auto">
          {isLoading ? (
            <Loader2 className="mr-2 h-4 w-4 animate-spin" />
          ) : (
            <Lightbulb className="mr-2 h-4 w-4" />
          )}
          AI Suggestions
        </Button>
      </div>

      {suggestions.length > 0 && (
        <div className="flex flex-wrap items-center gap-2">
          <p className="text-sm font-medium text-muted-foreground">Try these:</p>
          {suggestions.map((s, i) => (
            <Badge key={i} variant="outline" className="cursor-pointer hover:bg-accent">{s}</Badge>
          ))}
        </div>
      )}
    </div>
  );
}

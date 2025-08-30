import Image from 'next/image';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Star, Ticket, Clock } from 'lucide-react';
import type { Deal } from '@/lib/data';

function StarRating({ rating, className }: { rating: number; className?: string }) {
  return (
    <div className={`flex items-center gap-0.5 ${className}`}>
      {[...Array(5)].map((_, i) => (
        <Star
          key={i}
          className={`h-4 w-4 ${
            i < Math.floor(rating) ? 'text-accent fill-accent' : 'text-gray-300'
          }`}
        />
      ))}
       <span className="ml-1 text-sm text-muted-foreground">({rating})</span>
    </div>
  );
}

export function DealCard({ deal }: { deal: Deal }) {
  const originalPrice = deal.price / (1 - deal.discount / 100);

  return (
    <Card className="flex h-full flex-col overflow-hidden rounded-2xl shadow-lg transition-all hover:shadow-2xl hover:-translate-y-1">
      <div className="relative">
        <Image
          src={deal.image}
          alt={deal.title}
          width={600}
          height={400}
          className="aspect-[3/2] w-full object-cover"
          data-ai-hint={deal.dataAiHint}
        />
        <Badge variant="destructive" className="absolute right-3 top-3 text-sm font-bold">
          {deal.discount}% OFF
        </Badge>
      </div>
      <CardHeader>
        <CardTitle className="text-lg">{deal.title}</CardTitle>
        <CardDescription>{deal.merchantName}</CardDescription>
        <StarRating rating={deal.rating} className="pt-1"/>
      </CardHeader>
      <CardContent className="flex-grow">
        <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <span className="text-2xl font-bold text-primary">${deal.price.toFixed(2)}</span>
              <span className="text-sm text-muted-foreground line-through">${originalPrice.toFixed(2)}</span>
            </div>
             <Badge variant="secondary">{deal.category}</Badge>
        </div>
        <div className='flex items-center text-sm text-muted-foreground mt-2'>
            <Clock className="mr-1.5 h-4 w-4"/>
            <span>{deal.availability}</span>
        </div>
      </CardContent>
      <CardFooter>
        <Button className="w-full font-bold">Reserve Now</Button>
      </CardFooter>
    </Card>
  );
}

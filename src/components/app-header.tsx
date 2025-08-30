import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Search, Sparkles } from 'lucide-react';
import { cn } from '@/lib/utils';

export function AppHeader() {
  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-16 max-w-7xl items-center">
        <Link href="/" className="mr-6 flex items-center space-x-2">
          <Sparkles className="h-6 w-6 text-primary" />
          <span className="font-headline text-xl font-bold">giddydeal</span>
        </Link>
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <Input placeholder="Search for deals, merchants, and more..." className="pl-10" />
        </div>
        <nav className="ml-4 flex items-center space-x-2">
          <Button variant="ghost" asChild className="hidden sm:inline-flex rounded-full">
            <Link href="/merchant/dashboard">For Merchants</Link>
          </Button>
          <Button asChild className="rounded-full">
            <Link href="/onboarding">Sign Up</Link>
          </Button>
        </nav>
      </div>
    </header>
  );
}

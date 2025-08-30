import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Sparkles } from "lucide-react";
import Link from "next/link";

export default function MerchantLoginPage() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-background p-4">
      <div className="absolute top-8 left-8">
        <Link href="/" className="flex items-center space-x-2 text-foreground">
          <Sparkles className="h-6 w-6 text-primary" />
          <span className="font-bold">GiddyGo</span>
        </Link>
      </div>
      <Card className="w-full max-w-sm shadow-2xl">
        <CardHeader>
          <CardTitle className="text-2xl">Merchant Login</CardTitle>
          <CardDescription>Access your dashboard to manage deals and view analytics.</CardDescription>
        </CardHeader>
        <CardContent className="grid gap-4">
          <div className="grid gap-2">
            <Label htmlFor="email">Email</Label>
            <Input id="email" type="email" placeholder="m@example.com" required />
          </div>
          <div className="grid gap-2">
            <Label htmlFor="password">Password</Label>
            <Input id="password" type="password" required />
          </div>
        </CardContent>
        <CardFooter className="flex flex-col">
          <Button className="w-full" asChild>
            <Link href="/merchant/dashboard">Sign in</Link>
          </Button>
          <p className="mt-4 text-center text-sm text-muted-foreground">
            Not a merchant?{" "}
            <Link href="/" className="underline text-primary">
              Find deals
            </Link>
          </p>
        </CardFooter>
      </Card>
    </div>
  );
}

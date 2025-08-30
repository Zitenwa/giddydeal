
"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { z } from "zod";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/hooks/use-toast";
import { DollarSign, ShoppingCart, Users } from "lucide-react";

const reservations = [
  { deal: '50% Off Large Pizza', user: 'Alice', status: 'Confirmed', date: '2023-10-27 14:30' },
  { deal: 'Relaxing Spa Day Package', user: 'Bob', status: 'Used', date: '2023-10-26 11:00' },
  { deal: 'Weekend Getaway Flight', user: 'Charlie', status: 'Confirmed', date: '2023-10-27 18:00' },
  { deal: 'Movie Night for Two', user: 'David', status: 'Cancelled', date: '2023-10-25 20:00' },
];

const dealFormSchema = z.object({
  dealName: z.string().min(5, {
    message: "Deal name must be at least 5 characters.",
  }),
  description: z.string().min(10, {
    message: "Description must be at least 10 characters.",
  }),
  price: z.coerce.number().positive({ message: "Price must be a positive number."}),
  discount: z.coerce.number().int().min(1, { message: "Discount must be at least 1."}).max(100, { message: "Discount cannot exceed 100."}),
});

export default function DashboardPage() {
    const { toast } = useToast();
    const form = useForm<z.infer<typeof dealFormSchema>>({
        resolver: zodResolver(dealFormSchema),
        defaultValues: {
            dealName: "",
            description: "",
            price: undefined,
            discount: undefined,
        },
    });

    function onSubmit(values: z.infer<typeof dealFormSchema>) {
        console.log(values);
        toast({
            title: "Deal Created!",
            description: "Your new deal has been successfully created.",
        });
        form.reset();
    }

  return (
    <div className="container mx-auto">
        <h1 className="font-headline text-3xl font-bold tracking-tight mb-6">Merchant Dashboard</h1>
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3 mb-6">
          <Card className="rounded-2xl shadow-lg">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Total Revenue</CardTitle>
              <DollarSign className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">$45,231.89</div>
              <p className="text-xs text-muted-foreground">+20.1% from last month</p>
            </CardContent>
          </Card>
          <Card className="rounded-2xl shadow-lg">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Reservations</CardTitle>
              <ShoppingCart className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">+1230</div>
              <p className="text-xs text-muted-foreground">+15% from last month</p>
            </CardContent>
          </Card>
          <Card className="rounded-2xl shadow-lg">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">New Users</CardTitle>
              <Users className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">+573</div>
              <p className="text-xs text-muted-foreground">+50.1% from last month</p>
            </CardContent>
          </Card>
        </div>

        <div className="grid gap-6 md:grid-cols-5">
            <div className="md:col-span-3">
                <Card className="rounded-2xl shadow-lg">
                    <CardHeader>
                        <CardTitle>Recent Reservations</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <Table>
                            <TableHeader>
                                <TableRow>
                                    <TableHead>Deal</TableHead>
                                    <TableHead>User</TableHead>
                                    <TableHead>Status</TableHead>
                                    <TableHead className="text-right">Date</TableHead>
                                </TableRow>
                            </TableHeader>
                            <TableBody>
                                {reservations.map((res, i) => (
                                    <TableRow key={i}>
                                        <TableCell className="font-medium">{res.deal}</TableCell>
                                        <TableCell>{res.user}</TableCell>
                                        <TableCell>
                                            <Badge variant={res.status === 'Cancelled' ? 'destructive' : res.status === 'Used' ? 'secondary' : 'default'}>{res.status}</Badge>
                                        </TableCell>
                                        <TableCell className="text-right">{res.date}</TableCell>
                                    </TableRow>
                                ))}
                            </TableBody>
                        </Table>
                    </CardContent>
                </Card>
            </div>
            <div className="md:col-span-2">
                <Card className="rounded-2xl shadow-lg">
                    <CardHeader>
                        <CardTitle>Add New Deal</CardTitle>
                        <CardDescription>Create a new promotion for customers on Giddy Deals.</CardDescription>
                    </CardHeader>
                    <CardContent>
                        <Form {...form}>
                            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
                                <FormField
                                control={form.control}
                                name="dealName"
                                render={({ field }) => (
                                    <FormItem>
                                    <FormLabel>Deal Name</FormLabel>
                                    <FormControl>
                                        <Input placeholder="e.g., 2-for-1 Appetizers" {...field} />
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
                                        <Textarea placeholder="Full description of the deal" {...field} />
                                    </FormControl>
                                    <FormMessage />
                                    </FormItem>
                                )}
                                />
                                <div className="flex gap-4">
                                     <FormField
                                        control={form.control}
                                        name="price"
                                        render={({ field }) => (
                                            <FormItem className="w-1/2">
                                            <FormLabel>Price ($)</FormLabel>
                                            <FormControl>
                                                <Input type="number" placeholder="25.00" {...field} />
                                            </FormControl>
                                            <FormMessage />
                                            </FormItem>
                                        )}
                                    />
                                     <FormField
                                        control={form.control}
                                        name="discount"
                                        render={({ field }) => (
                                            <FormItem className="w-1/2">
                                            <FormLabel>Discount (%)</FormLabel>
                                            <FormControl>
                                                <Input type="number" placeholder="50" {...field} />
                                            </FormControl>
                                            <FormMessage />
                                            </FormItem>
                                        )}
                                    />
                                </div>
                                <Button type="submit" className="w-full font-bold">Create Deal</Button>
                            </form>
                        </Form>
                    </CardContent>
                </Card>
            </div>
        </div>
      </div>
  );
}

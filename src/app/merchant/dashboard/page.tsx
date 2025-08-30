import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Textarea } from "@/components/ui/textarea";
import { DollarSign, ShoppingCart, Users } from "lucide-react";

const reservations = [
  { deal: '50% Off Large Pizza', user: 'Alice', status: 'Confirmed', date: '2023-10-27 14:30' },
  { deal: 'Relaxing Spa Day Package', user: 'Bob', status: 'Used', date: '2023-10-26 11:00' },
  { deal: 'Weekend Getaway Flight', user: 'Charlie', status: 'Confirmed', date: '2023-10-27 18:00' },
  { deal: 'Movie Night for Two', user: 'David', status: 'Cancelled', date: '2023-10-25 20:00' },
];

export default function DashboardPage() {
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
                    <CardContent className="space-y-4">
                        <Input placeholder="Deal Name (e.g., 2-for-1 Appetizers)" />
                        <Textarea placeholder="Full Description" />
                        <div className="flex gap-4">
                           <Input type="number" placeholder="Price ($)" />
                           <Input type="number" placeholder="Discount (%)" />
                        </div>
                        <Button className="w-full font-bold">Create Deal</Button>
                    </CardContent>
                </Card>
            </div>
        </div>
      </div>
  );
}

"use client";

import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Search, Plus, BookOpen, Edit, Trash2 } from "lucide-react";
import { toast } from "sonner";
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogFooter,
    DialogHeader,
    DialogTitle,
    DialogTrigger,
} from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select";

// Mock Data
const BOOKS = [
    { id: "BK-001", title: "The Great Gatsby", author: "F. Scott Fitzgerald", category: "Fiction", isbn: "978-0743273565", status: "Available", copies: 5 },
    { id: "BK-002", title: "A Brief History of Time", author: "Stephen Hawking", category: "Science", isbn: "978-0553380163", status: "Out of Stock", copies: 0 },
    { id: "BK-003", title: "Clean Code", author: "Robert C. Martin", category: "Technology", isbn: "978-0132350884", status: "Available", copies: 3 },
    { id: "BK-004", title: "To Kill a Mockingbird", author: "Harper Lee", category: "Fiction", isbn: "978-0061120084", status: "Available", copies: 8 },
    { id: "BK-005", title: "Introduction to Algorithms", author: "Cormen et al.", category: "Education", isbn: "978-0262033848", status: "Available", copies: 2 },
];

export default function CatalogPage() {
    const [books, setBooks] = useState(BOOKS);
    const [searchTerm, setSearchTerm] = useState("");
    const [isAddOpen, setIsAddOpen] = useState(false);

    const filteredBooks = books.filter(
        (b) =>
            b.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
            b.author.toLowerCase().includes(searchTerm.toLowerCase()) ||
            b.isbn.includes(searchTerm)
    );

    const handleAddBook = (e: React.FormEvent) => {
        e.preventDefault();
        const formData = new FormData(e.target as HTMLFormElement);
        const newBook = {
            id: `BK-${Math.floor(Math.random() * 1000)}`,
            title: formData.get("title") as string,
            author: formData.get("author") as string,
            category: formData.get("category") as string,
            isbn: formData.get("isbn") as string,
            status: "Available",
            copies: parseInt(formData.get("copies") as string),
        };
        setBooks([...books, newBook]);
        setIsAddOpen(false);
        toast.success("Book added to catalog");
    };

    const handleDelete = (id: string) => {
        setBooks(books.filter(b => b.id !== id));
        toast.success("Book removed from catalog");
    };

    return (
        <div className="space-y-6">
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                <div>
                    <h1 className="text-3xl font-bold tracking-tight">Book Catalog</h1>
                    <p className="text-muted-foreground">
                        Manage library inventory and track availability.
                    </p>
                </div>
                <Dialog open={isAddOpen} onOpenChange={setIsAddOpen}>
                    <DialogTrigger asChild>
                        <Button>
                            <Plus className="mr-2 h-4 w-4" />
                            Add New Book
                        </Button>
                    </DialogTrigger>
                    <DialogContent>
                        <form onSubmit={handleAddBook}>
                            <DialogHeader>
                                <DialogTitle>Add to Catalog</DialogTitle>
                                <DialogDescription>
                                    Enter book details to add to the library inventory.
                                </DialogDescription>
                            </DialogHeader>
                            <div className="grid gap-4 py-4">
                                <div className="space-y-2">
                                    <Label htmlFor="title">Book Title</Label>
                                    <Input id="title" name="title" required />
                                </div>
                                <div className="grid grid-cols-2 gap-4">
                                    <div className="space-y-2">
                                        <Label htmlFor="author">Author</Label>
                                        <Input id="author" name="author" required />
                                    </div>
                                    <div className="space-y-2">
                                        <Label htmlFor="isbn">ISBN</Label>
                                        <Input id="isbn" name="isbn" required />
                                    </div>
                                </div>
                                <div className="grid grid-cols-2 gap-4">
                                    <div className="space-y-2">
                                        <Label htmlFor="category">Category</Label>
                                        <Select name="category" defaultValue="Fiction">
                                            <SelectTrigger>
                                                <SelectValue />
                                            </SelectTrigger>
                                            <SelectContent>
                                                <SelectItem value="Fiction">Fiction</SelectItem>
                                                <SelectItem value="Science">Science</SelectItem>
                                                <SelectItem value="Technology">Technology</SelectItem>
                                                <SelectItem value="Education">Education</SelectItem>
                                                <SelectItem value="History">History</SelectItem>
                                            </SelectContent>
                                        </Select>
                                    </div>
                                    <div className="space-y-2">
                                        <Label htmlFor="copies">No. of Copies</Label>
                                        <Input id="copies" name="copies" type="number" min="1" defaultValue="1" required />
                                    </div>
                                </div>
                            </div>
                            <DialogFooter>
                                <Button type="submit">Add Book</Button>
                            </DialogFooter>
                        </form>
                    </DialogContent>
                </Dialog>
            </div>

            <Card>
                <CardHeader>
                    <CardTitle>Inventory List</CardTitle>
                    <div className="flex items-center py-4">
                        <div className="relative w-full max-w-sm">
                            <Search className="absolute left-2 top-2.5 h-4 w-4 text-muted-foreground" />
                            <Input
                                placeholder="Search by title, author, or ISBN..."
                                value={searchTerm}
                                onChange={(e) => setSearchTerm(e.target.value)}
                                className="pl-8"
                            />
                        </div>
                    </div>
                </CardHeader>
                <CardContent>
                    <Table>
                        <TableHeader>
                            <TableRow>
                                <TableHead>Title</TableHead>
                                <TableHead>Author</TableHead>
                                <TableHead>Category</TableHead>
                                <TableHead>ISBN</TableHead>
                                <TableHead>Copies</TableHead>
                                <TableHead>Status</TableHead>
                                <TableHead className="text-right">Actions</TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {filteredBooks.map((book) => (
                                <TableRow key={book.id}>
                                    <TableCell className="font-medium">
                                        <div className="flex items-center gap-2">
                                            <BookOpen className="h-4 w-4 text-primary" />
                                            {book.title}
                                        </div>
                                    </TableCell>
                                    <TableCell>{book.author}</TableCell>
                                    <TableCell>{book.category}</TableCell>
                                    <TableCell className="font-mono text-xs">{book.isbn}</TableCell>
                                    <TableCell>{book.copies}</TableCell>
                                    <TableCell>
                                        <Badge variant={book.status === "Available" ? "default" : "destructive"}>
                                            {book.status}
                                        </Badge>
                                    </TableCell>
                                    <TableCell className="text-right">
                                        <div className="flex justify-end gap-2">
                                            <Button variant="ghost" size="icon" className="h-8 w-8">
                                                <Edit className="h-4 w-4 text-muted-foreground" />
                                            </Button>
                                            <Button variant="ghost" size="icon" className="h-8 w-8" onClick={() => handleDelete(book.id)}>
                                                <Trash2 className="h-4 w-4 text-red-500" />
                                            </Button>
                                        </div>
                                    </TableCell>
                                </TableRow>
                            ))}
                        </TableBody>
                    </Table>
                </CardContent>
            </Card>
        </div>
    );
}

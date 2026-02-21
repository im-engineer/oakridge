"use client";

import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Textarea } from "@/components/ui/textarea";
import { Send, Search, MoreVertical, Phone, Video } from "lucide-react";

const CONTACTS = [
    { id: 1, name: "Mr. John Doe", role: "Math Teacher", avatar: "/avatars/teacher-1.png", status: "online", lastMsg: "See you at the meeting." },
    { id: 2, name: "Ms. Emily Davis", role: "Science Teacher", avatar: "/avatars/teacher-2.png", status: "offline", lastMsg: "Don't forget the permission slip." },
    { id: 3, name: "Mrs. Linda White", role: "Principal", avatar: "/avatars/principal.png", status: "busy", lastMsg: "Please schedule an appointment." },
];

const MESSAGES = [
    { id: 1, sender: "Mr. John Doe", content: "Hello Mr. Smith, just wanted to let you know that Robert is doing great in Algebra.", time: "10:30 AM", isMe: false },
    { id: 2, sender: "Me", content: "That's wonderful to hear! He has been studying hard.", time: "10:32 AM", isMe: true },
    { id: 3, sender: "Mr. John Doe", content: "Yes, I can see the improvement. Keep it up!", time: "10:33 AM", isMe: false },
    { id: 4, sender: "Me", content: "Thank you for your support.", time: "10:35 AM", isMe: true },
];

export default function MessagesPage() {
    const [selectedContact, setSelectedContact] = useState(CONTACTS[0]);
    const [msgInput, setMsgInput] = useState("");

    const handleSendMessage = (e: React.FormEvent) => {
        e.preventDefault();
        setMsgInput("");
        // Mock send logic
    };

    return (
        <div className="flex h-[calc(100vh-120px)] flex-col space-y-4">
            <div>
                <h1 className="text-3xl font-bold tracking-tight">Messages</h1>
                <p className="text-muted-foreground">
                    Communicate with teachers and school staff.
                </p>
            </div>

            <div className="flex flex-1 gap-4 overflow-hidden rounded-lg border bg-background shadow-sm">
                {/* Contacts Sidebar */}
                <div className="w-80 border-r flex flex-col hidden md:flex">
                    <div className="p-4 border-b">
                        <div className="relative">
                            <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
                            <Input placeholder="Search messages..." className="pl-8" />
                        </div>
                    </div>
                    <ScrollArea className="flex-1">
                        <div className="flex flex-col gap-1 p-2">
                            {CONTACTS.map((contact) => (
                                <button
                                    key={contact.id}
                                    onClick={() => setSelectedContact(contact)}
                                    className={`flex items-start gap-3 rounded-lg p-3 text-left transition-colors hover:bg-accent ${selectedContact.id === contact.id ? "bg-accent" : ""}`}
                                >
                                    <Avatar>
                                        <AvatarImage src={contact.avatar} />
                                        <AvatarFallback>{contact.name.charAt(0)}</AvatarFallback>
                                    </Avatar>
                                    <div className="flex-1 overflow-hidden">
                                        <div className="flex items-center justify-between">
                                            <span className="font-semibold">{contact.name}</span>
                                            <span className="text-xs text-muted-foreground">10:30 AM</span>
                                        </div>
                                        <div className="text-xs text-muted-foreground truncate">
                                            {contact.role}
                                        </div>
                                        <div className="text-xs text-muted-foreground truncate mt-1">
                                            {contact.lastMsg}
                                        </div>
                                    </div>
                                </button>
                            ))}
                        </div>
                    </ScrollArea>
                </div>

                {/* Chat Area */}
                <div className="flex flex-1 flex-col">
                    <div className="flex items-center justify-between border-b p-4">
                        <div className="flex items-center gap-3">
                            <Avatar>
                                <AvatarImage src={selectedContact.avatar} />
                                <AvatarFallback>{selectedContact.name.charAt(0)}</AvatarFallback>
                            </Avatar>
                            <div>
                                <div className="font-semibold">{selectedContact.name}</div>
                                <div className="text-xs text-muted-foreground flex items-center gap-1">
                                    <span className={`inline-block h-2 w-2 rounded-full ${selectedContact.status === 'online' ? 'bg-green-500' : 'bg-gray-300'}`}></span>
                                    {selectedContact.status}
                                </div>
                            </div>
                        </div>
                        <div className="flex items-center gap-2">
                            <Button variant="ghost" size="icon">
                                <Phone className="h-4 w-4" />
                            </Button>
                            <Button variant="ghost" size="icon">
                                <Video className="h-4 w-4" />
                            </Button>
                            <Button variant="ghost" size="icon">
                                <MoreVertical className="h-4 w-4" />
                            </Button>
                        </div>
                    </div>

                    <ScrollArea className="flex-1 p-4">
                        <div className="flex flex-col gap-4">
                            {MESSAGES.map((msg) => (
                                <div
                                    key={msg.id}
                                    className={`flex ${msg.isMe ? "justify-end" : "justify-start"}`}
                                >
                                    <div
                                        className={`rounded-2xl px-4 py-2 max-w-[80%] ${msg.isMe
                                            ? "bg-primary text-primary-foreground"
                                            : "bg-muted"
                                            }`}
                                    >
                                        <div className="text-sm">{msg.content}</div>
                                        <div className={`text-[10px] mt-1 ${msg.isMe ? "text-primary-foreground/70" : "text-muted-foreground"}`}>
                                            {msg.time}
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </ScrollArea>

                    <div className="p-4 border-t">
                        <form onSubmit={handleSendMessage} className="flex gap-2">
                            <Textarea
                                placeholder="Type your message..."
                                className="min-h-[50px] resize-none"
                                value={msgInput}
                                onChange={(e) => setMsgInput(e.target.value)}
                            />
                            <Button type="submit" size="icon" className="h-[50px] w-[50px]">
                                <Send className="h-5 w-5" />
                            </Button>
                        </form>
                    </div>
                </div>
            </div>
        </div>
    );
}

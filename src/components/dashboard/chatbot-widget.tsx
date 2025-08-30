"use client"

import { Button } from "../ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../ui/card"
import { Textarea } from "../ui/textarea"
import { Send, Bot } from "lucide-react"
import { useToast } from "@/hooks/use-toast"

export function ChatbotWidget() {
    const { toast } = useToast()

    const handleSend = () => {
        toast({
            title: "Prototype Feature",
            description: "This chatbot interface is for demonstration purposes.",
        })
    }
    
    return (
        <Card>
            <CardHeader>
                <div className="flex items-center gap-2">
                    <Bot className="h-5 w-5 text-primary"/>
                    <CardTitle className="text-lg">Quick Actions</CardTitle>
                </div>
                <CardDescription>Use the chat to manage your store.</CardDescription>
            </CardHeader>
            <CardContent>
                <div className="space-y-4">
                    <div className="h-32 rounded-lg border bg-muted/50 p-4 text-sm text-muted-foreground">
                        Try typing: "Add a new deal for 50% off on all salads for this weekend"
                    </div>
                    <div className="relative">
                        <Textarea placeholder="Type your command..." className="pr-16" />
                        <Button type="submit" size="icon" className="absolute right-2.5 top-1/2 -translate-y-1/2 h-8 w-8" onClick={handleSend}>
                            <Send className="h-4 w-4" />
                            <span className="sr-only">Send</span>
                        </Button>
                    </div>
                </div>
            </CardContent>
        </Card>
    )
}

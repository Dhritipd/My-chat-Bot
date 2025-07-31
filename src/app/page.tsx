'use client';

import { useRef, useState, useEffect } from "react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Upload, Send, X } from "lucide-react";

type Role = "user" | "model";

type Message = {
  role: Role;
  text: string;
  file?: {
    name: string;
    type: string;
    size: number;
  };
};

export default function Home() {
  const inputRef = useRef<HTMLInputElement>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const bottomRef = useRef<HTMLDivElement>(null);
  const [messages, setMessages] = useState<Message[]>([]);
  const [loading, setLoading] = useState(false);
  const [selectedFile, setSelectedFile] = useState<File | null>(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const handleFileSelect = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      // Check file size (max 10MB)
      if (file.size > 10 * 1024 * 1024) {
        alert('File size must be less than 10MB');
        return;
      }
      // Check file type (images and text files)
      const allowedTypes = ['image/jpeg', 'image/png', 'image/gif', 'image/webp', 'text/plain', 'application/pdf'];
      if (!allowedTypes.includes(file.type)) {
        alert('Only images, text files, and PDFs are supported');
        return;
      }
      setSelectedFile(file);
    }
  };

  const removeFile = () => {
    setSelectedFile(null);
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  const fileToBase64 = (file: File): Promise<string> => {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.readAsDataURL(file);
      reader.onload = () => {
        const result = reader.result as string;
        resolve(result.split(',')[1]); // Remove data:image/jpeg;base64, prefix
      };
      reader.onerror = error => reject(error);
    });
  };

  const handleSend = async () => {
    const userText = inputRef.current?.value;
    if (!userText?.trim()) return;

    // Create user message with file info if present
    const userMessage: Message = {
      role: "user",
      text: userText,
      ...(selectedFile && {
        file: {
          name: selectedFile.name,
          type: selectedFile.type,
          size: selectedFile.size,
        },
      }),
    };

    const newMessages: Message[] = [...messages, userMessage];
    setMessages(newMessages);
    if (inputRef.current) inputRef.current.value = "";

    setLoading(true);

    try {
      let fileData = null;
      if (selectedFile) {
        const base64Data = await fileToBase64(selectedFile);
        fileData = {
          data: base64Data,
          mimeType: selectedFile.type,
        };
      }

      const res = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          messages: newMessages,
          file: fileData,
        }),
      });

      const data = await res.json();
      
      if (!res.ok) {
        throw new Error(data.error || 'Failed to get response');
      }

      const reply = data.text || "No response";
      setMessages((prev) => [...prev, { role: "model", text: reply }]);
      
      // Clear selected file after sending
      if (selectedFile) {
        removeFile();
      }
    } catch (err) {
      console.error("API error:", err);
      setMessages((prev) => [...prev, { role: "model", text: "Something went wrong. Please try again." }]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-between p-4 sm:p-8 bg-gray-100 dark:bg-black">
      <h1 className="text-2xl font-bold my-4">💬 MyChatBot</h1>

      <div className="w-full max-w-xl flex flex-col gap-4 flex-1 overflow-y-auto mb-4">
        {messages.map((msg, idx) => (
          <Card
            key={idx}
            className={
              msg.role === "user"
                ? "self-end bg-blue-200 dark:bg-blue-800"
                : "self-start bg-white dark:bg-gray-800"
            }
          >
            <CardContent className="p-3 text-sm whitespace-pre-wrap">
              <strong>{msg.role === "user" ? "You" : "AI"}:</strong> {msg.text}
              {msg.file && (
                <div className="mt-2 p-2 bg-gray-100 dark:bg-gray-700 rounded text-xs">
                  📎 {msg.file.name} ({(msg.file.size / 1024).toFixed(1)} KB)
                </div>
              )}
            </CardContent>
          </Card>
        ))}

        {loading && (
          <Card className="self-start bg-white dark:bg-gray-800">
            <CardContent className="p-3 text-sm italic text-gray-500">
              Typing...
            </CardContent>
          </Card>
        )}
        <div ref={bottomRef} />
      </div>

      <div className="w-full max-w-xl space-y-2">
        {/* File upload preview */}
        {selectedFile && (
          <div className="flex items-center justify-between p-2 bg-blue-50 dark:bg-blue-900/20 rounded-lg border">
            <div className="flex items-center gap-2 text-sm">
              <Upload className="h-4 w-4" />
              <span>{selectedFile.name}</span>
              <span className="text-gray-500">({(selectedFile.size / 1024).toFixed(1)} KB)</span>
            </div>
            <Button
              variant="ghost"
              size="sm"
              onClick={removeFile}
              className="h-6 w-6 p-0"
            >
              <X className="h-4 w-4" />
            </Button>
          </div>
        )}
        
        {/* Input section */}
        <div className="flex gap-2 items-center">
          <Input
            ref={inputRef}
            placeholder="Type your message..."
            onKeyDown={(e) => e.key === "Enter" && !e.shiftKey && handleSend()}
            className="flex-1"
          />
          
          {/* File upload button */}
          <input
            ref={fileInputRef}
            type="file"
            accept="image/*,.txt,.pdf"
            onChange={handleFileSelect}
            className="hidden"
          />
          <Button
            variant="outline"
            size="icon"
            onClick={() => fileInputRef.current?.click()}
            disabled={loading}
            title="Upload file"
          >
            <Upload className="h-4 w-4" />
          </Button>
          
          {/* Send button */}
          <Button onClick={handleSend} disabled={loading}>
            <Send className="h-4 w-4" />
          </Button>
        </div>
      </div>
    </div>
  );
}

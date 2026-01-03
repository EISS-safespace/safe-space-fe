"use client";

import { useState } from "react";
import { MessageCircle, Users, Search } from "lucide-react";
import { Button } from "@/components/ui/Button";

export default function ChatPage() {
  const [selectedChat, setSelectedChat] = useState<string | null>(null);

  const moodChannels = [
    { id: "1", name: "Happy Vibes", mood: "happy", members: 42 },
    { id: "2", name: "Anxiety Support", mood: "anxious", members: 38 },
    { id: "3", name: "Venting Space", mood: "sad", members: 51 },
    { id: "4", name: "Success Stories", mood: "grateful", members: 29 },
  ];

  const directMessages = [
    { id: "dm1", name: "Anonymous Panda", lastMessage: "Thank you for your support!", time: "2m ago", unread: 2 },
    { id: "dm2", name: "Anonymous Fox", lastMessage: "How are you feeling today?", time: "1h ago", unread: 0 },
  ];

  return (
    <div className="flex h-screen w-full bg-background">
      {/* Sidebar - Chat List */}
      <div className="w-full border-r border-border bg-card md:w-80">
        <div className="p-4">
          <h1 className="mb-4 text-2xl font-bold">Messages</h1>

          {/* Search */}
          <div className="relative mb-4">
            <Search className="absolute left-3 top-1/2 h-5 w-5 -translate-y-1/2 text-muted-foreground" />
            <input
              type="text"
              placeholder="Search messages..."
              className="w-full rounded-lg border border-border bg-background py-2 pl-10 pr-4 focus:outline-none focus:ring-2 focus:ring-primary"
            />
          </div>

          {/* Tabs */}
          <div className="mb-4 flex gap-2">
            <button className="flex-1 rounded-lg bg-primary px-4 py-2 text-sm font-medium text-primary-foreground">
              Direct Messages
            </button>
            <button className="flex-1 rounded-lg bg-muted px-4 py-2 text-sm font-medium text-muted-foreground hover:bg-muted/80">
              Channels
            </button>
          </div>

          {/* Direct Messages List */}
          <div className="space-y-2">
            <h3 className="mb-2 text-sm font-semibold text-muted-foreground">
              Direct Messages
            </h3>
            {directMessages.map((dm) => (
              <button
                key={dm.id}
                onClick={() => setSelectedChat(dm.id)}
                className={`w-full rounded-lg p-3 text-left transition-colors ${
                  selectedChat === dm.id
                    ? "bg-primary/10"
                    : "hover:bg-muted"
                }`}
              >
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <div className="flex items-center gap-2">
                      <span className="font-semibold">{dm.name}</span>
                      {dm.unread > 0 && (
                        <span className="rounded-full bg-primary px-2 py-0.5 text-xs text-primary-foreground">
                          {dm.unread}
                        </span>
                      )}
                    </div>
                    <p className="truncate text-sm text-muted-foreground">
                      {dm.lastMessage}
                    </p>
                  </div>
                  <span className="text-xs text-muted-foreground">
                    {dm.time}
                  </span>
                </div>
              </button>
            ))}
          </div>

          {/* Mood Channels */}
          <div className="mt-6 space-y-2">
            <h3 className="mb-2 text-sm font-semibold text-muted-foreground">
              Mood-Based Channels
            </h3>
            {moodChannels.map((channel) => (
              <button
                key={channel.id}
                onClick={() => setSelectedChat(channel.id)}
                className={`w-full rounded-lg p-3 text-left transition-colors ${
                  selectedChat === channel.id
                    ? "bg-primary/10"
                    : "hover:bg-muted"
                }`}
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Users className="h-4 w-4 text-muted-foreground" />
                    <span className="font-semibold">{channel.name}</span>
                  </div>
                  <span className="text-xs text-muted-foreground">
                    {channel.members} members
                  </span>
                </div>
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Chat Area */}
      <div className="flex flex-1 flex-col">
        {selectedChat ? (
          <>
            {/* Chat Header */}
            <div className="border-b border-border bg-card p-4">
              <div className="flex items-center justify-between">
                <div>
                  <h2 className="font-bold">Anonymous Panda</h2>
                  <p className="text-sm text-muted-foreground">Active now</p>
                </div>
                <Button variant="outline" size="sm">
                  View Profile
                </Button>
              </div>
            </div>

            {/* Messages */}
            <div className="flex-1 overflow-y-auto p-4">
              <div className="space-y-4">
                <div className="flex justify-start">
                  <div className="max-w-md rounded-lg bg-muted p-3">
                    <p>Hey, how are you doing today?</p>
                    <span className="mt-1 block text-xs text-muted-foreground">
                      10:30 AM
                    </span>
                  </div>
                </div>
                <div className="flex justify-end">
                  <div className="max-w-md rounded-lg bg-primary p-3 text-primary-foreground">
                    <p>I&apos;m doing better, thanks for asking!</p>
                    <span className="mt-1 block text-xs opacity-80">
                      10:32 AM
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* Message Input */}
            <div className="border-t border-border bg-card p-4">
              <div className="flex gap-2">
                <input
                  type="text"
                  placeholder="Type a message..."
                  className="flex-1 rounded-lg border border-border bg-background px-4 py-2 focus:outline-none focus:ring-2 focus:ring-primary"
                />
                <Button>Send</Button>
              </div>
            </div>
          </>
        ) : (
          <div className="flex flex-1 items-center justify-center">
            <div className="text-center">
              <MessageCircle className="mx-auto mb-4 h-16 w-16 text-muted-foreground" />
              <h2 className="mb-2 text-xl font-bold">Select a conversation</h2>
              <p className="text-muted-foreground">
                Choose a chat from the sidebar to start messaging
              </p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}


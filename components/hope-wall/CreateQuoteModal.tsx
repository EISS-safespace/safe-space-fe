"use client";

import { useState } from "react";
import { X, Loader2, MessageCircle } from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { TextArea } from "@/components/ui/TextArea";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { hopeWallAPI } from "@/lib/api/endpoints";
import toast from "react-hot-toast";

interface CreateQuoteModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSuccess: () => void;
}

const QUOTE_CATEGORIES = [
  { value: "motivation", label: "Motivation" },
  { value: "hope", label: "Hope" },
  { value: "strength", label: "Strength" },
  { value: "recovery", label: "Recovery" },
  { value: "self_love", label: "Self-Love" },
  { value: "mindfulness", label: "Mindfulness" },
  { value: "general", label: "General" },
];

export function CreateQuoteModal({ isOpen, onClose, onSuccess }: CreateQuoteModalProps) {
  const [formData, setFormData] = useState({
    text: "",
    author: "",
    category: "general",
  });
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!formData.text.trim()) {
      toast.error("Please enter the quote text");
      return;
    }

    if (formData.text.length < 10) {
      toast.error("Quote must be at least 10 characters");
      return;
    }

    if (formData.text.length > 500) {
      toast.error("Quote must be at most 500 characters");
      return;
    }

    try {
      setIsLoading(true);
      const response = await hopeWallAPI.createQuote(formData);
      toast.success(response.data.message || "Quote submitted successfully!");
      setFormData({ text: "", author: "", category: "general" });
      onSuccess();
      onClose();
    } catch (error: any) {
      toast.error(error.response?.data?.message || "Failed to submit quote");
    } finally {
      setIsLoading(false);
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
      <Card className="w-full max-w-2xl max-h-[90vh] overflow-y-auto">
        <CardHeader>
          <div className="flex items-start justify-between">
            <div className="flex items-center gap-3">
              <MessageCircle className="h-6 w-6 text-primary" />
              <div>
                <CardTitle className="text-2xl">Submit a Quote</CardTitle>
                <CardDescription>
                  Share an inspiring quote that helped you on your journey
                </CardDescription>
              </div>
            </div>
            <button
              onClick={onClose}
              className="rounded-full p-2 hover:bg-muted transition-colors"
              disabled={isLoading}
            >
              <X className="h-5 w-5" />
            </button>
          </div>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Quote Text */}
            <div className="space-y-2">
              <Label htmlFor="text">Quote Text *</Label>
              <TextArea
                id="text"
                placeholder="Enter the inspiring quote..."
                value={formData.text}
                onChange={(e) => setFormData({ ...formData, text: e.target.value })}
                rows={4}
                maxLength={500}
                disabled={isLoading}
                className="resize-none"
              />
              <p className="text-sm text-muted-foreground text-right">
                {formData.text.length}/500 characters
              </p>
            </div>

            {/* Author */}
            <div className="space-y-2">
              <Label htmlFor="author">Author (Optional)</Label>
              <Input
                id="author"
                placeholder="e.g., Maya Angelou, Unknown, Anonymous..."
                value={formData.author}
                onChange={(e) => setFormData({ ...formData, author: e.target.value })}
                maxLength={100}
                disabled={isLoading}
              />
              <p className="text-xs text-muted-foreground">
                Leave blank if author is unknown
              </p>
            </div>

            {/* Category */}
            <div className="space-y-2">
              <Label htmlFor="category">Category *</Label>
              <Select
                value={formData.category}
                onValueChange={(value) => setFormData({ ...formData, category: value })}
                disabled={isLoading}
              >
                <SelectTrigger>
                  <SelectValue placeholder="Select a category" />
                </SelectTrigger>
                <SelectContent>
                  {QUOTE_CATEGORIES.map((cat) => (
                    <SelectItem key={cat.value} value={cat.value}>
                      {cat.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            {/* Submit Button */}
            <div className="flex gap-3 pt-4">
              <Button type="submit" className="flex-1" disabled={isLoading}>
                {isLoading ? (
                  <>
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                    Submitting...
                  </>
                ) : (
                  "Submit Quote"
                )}
              </Button>
              <Button type="button" variant="outline" onClick={onClose} disabled={isLoading}>
                Cancel
              </Button>
            </div>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}


"use client";

import { useState, useEffect } from "react";
import { Heart, Star, Plus, Filter, Eye, Calendar, User, MessageCircle } from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { hopeWallAPI } from "@/lib/api/endpoints";
import toast from "react-hot-toast";
import { format } from "date-fns";
import { CreateStoryModal } from "@/components/hope-wall/CreateStoryModal";
import { CreateQuoteModal } from "@/components/hope-wall/CreateQuoteModal";
import { StoryDetailModal } from "@/components/hope-wall/StoryDetailModal";

interface Story {
  id: string;
  title: string;
  content: string;
  category: string;
  isAnonymous: boolean;
  viewCount: number;
  createdAt: string;
  author?: {
    displayName: string;
    username?: string;
    isAnonymous?: boolean;
  };
  featuredAt?: string;
}

interface Quote {
  id: string;
  text: string;
  author?: string;
  category: string;
  isFeatured: boolean;
}

const STORY_CATEGORIES = [
  { value: "all", label: "All Stories" },
  { value: "anxiety", label: "Anxiety" },
  { value: "depression", label: "Depression" },
  { value: "ptsd", label: "PTSD" },
  { value: "eating_disorder", label: "Eating Disorder" },
  { value: "addiction", label: "Addiction" },
  { value: "grief", label: "Grief" },
  { value: "trauma", label: "Trauma" },
  { value: "self_harm", label: "Self-Harm" },
  { value: "bipolar", label: "Bipolar" },
  { value: "ocd", label: "OCD" },
  { value: "general", label: "General" },
];

const QUOTE_CATEGORIES = [
  { value: "all", label: "All Quotes" },
  { value: "motivation", label: "Motivation" },
  { value: "hope", label: "Hope" },
  { value: "strength", label: "Strength" },
  { value: "recovery", label: "Recovery" },
  { value: "self_love", label: "Self-Love" },
  { value: "mindfulness", label: "Mindfulness" },
  { value: "general", label: "General" },
];

export default function HopeWallPage() {
  const [activeTab, setActiveTab] = useState("stories");
  const [stories, setStories] = useState<Story[]>([]);
  const [quotes, setQuotes] = useState<Quote[]>([]);
  const [selectedStoryCategory, setSelectedStoryCategory] = useState("all");
  const [selectedQuoteCategory, setSelectedQuoteCategory] = useState("all");
  const [isLoading, setIsLoading] = useState(true);
  const [showCreateStory, setShowCreateStory] = useState(false);
  const [showCreateQuote, setShowCreateQuote] = useState(false);
  const [selectedStoryId, setSelectedStoryId] = useState<string | null>(null);

  useEffect(() => {
    loadStories();
    loadQuotes();
  }, []);

  const loadStories = async (category?: string) => {
    try {
      setIsLoading(true);
      const params = category && category !== "all" ? { category } : {};
      const response = await hopeWallAPI.getStories(params);
      setStories(response.data.stories || []);
    } catch (error) {
      toast.error("Failed to load stories");
      console.error(error);
    } finally {
      setIsLoading(false);
    }
  };

  const loadQuotes = async (category?: string) => {
    try {
      const params = category && category !== "all" ? { category } : {};
      const response = await hopeWallAPI.getQuotes(params);
      setQuotes(response.data.quotes || []);
    } catch (error) {
      toast.error("Failed to load quotes");
      console.error(error);
    }
  };

  const handleCategoryChange = (category: string) => {
    if (activeTab === "stories") {
      setSelectedStoryCategory(category);
      loadStories(category);
    } else {
      setSelectedQuoteCategory(category);
      loadQuotes(category);
    }
  };

  const getCategoryColor = (category: string) => {
    const colors: Record<string, string> = {
      anxiety: "bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200",
      depression: "bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200",
      ptsd: "bg-purple-100 text-purple-800 dark:bg-purple-900 dark:text-purple-200",
      eating_disorder: "bg-pink-100 text-pink-800 dark:bg-pink-900 dark:text-pink-200",
      addiction: "bg-orange-100 text-orange-800 dark:bg-orange-900 dark:text-orange-200",
      grief: "bg-gray-100 text-gray-800 dark:bg-gray-900 dark:text-gray-200",
      trauma: "bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200",
      self_harm: "bg-indigo-100 text-indigo-800 dark:bg-indigo-900 dark:text-indigo-200",
      bipolar: "bg-teal-100 text-teal-800 dark:bg-teal-900 dark:text-teal-200",
      ocd: "bg-cyan-100 text-cyan-800 dark:bg-cyan-900 dark:text-cyan-200",
      general: "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200",
    };
    return colors[category] || "bg-gray-100 text-gray-800 dark:bg-gray-900 dark:text-gray-200";
  };

  return (
    <div className="min-h-screen bg-background p-4 sm:p-6 lg:p-8">
      <div className="mx-auto w-full max-w-7xl">
        {/* Header */}
        <div className="mb-8 text-center">
          <div className="mb-4 flex items-center justify-center gap-3">
            <Heart className="h-12 w-12 text-primary" />
            <Star className="h-8 w-8 text-yellow-500" />
          </div>
          <h1 className="mb-2 text-4xl font-bold">Hope Wall</h1>
          <p className="text-lg text-muted-foreground">
            Recovery stories and uplifting content to inspire your journey
          </p>
        </div>

        {/* Tabs */}
        <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
          <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <TabsList className="w-full sm:w-auto">
              <TabsTrigger value="stories" className="flex-1 sm:flex-none">
                <Heart className="mr-2 h-4 w-4" />
                Stories
              </TabsTrigger>
              <TabsTrigger value="quotes" className="flex-1 sm:flex-none">
                <MessageCircle className="mr-2 h-4 w-4" />
                Quotes
              </TabsTrigger>
            </TabsList>

            <div className="flex gap-2 w-full sm:w-auto">
              {activeTab === "stories" ? (
                <Button onClick={() => setShowCreateStory(true)} className="flex-1 sm:flex-none">
                  <Plus className="mr-2 h-4 w-4" />
                  Share Your Story
                </Button>
              ) : (
                <Button onClick={() => setShowCreateQuote(true)} className="flex-1 sm:flex-none">
                  <Plus className="mr-2 h-4 w-4" />
                  Submit Quote
                </Button>
              )}
            </div>
          </div>

          {/* Category Filter */}
          <div className="mb-6">
            <div className="flex items-center gap-2 mb-3">
              <Filter className="h-4 w-4 text-muted-foreground" />
              <span className="text-sm font-medium">Filter by category:</span>
            </div>
            <div className="flex flex-wrap gap-2">
              {(activeTab === "stories" ? STORY_CATEGORIES : QUOTE_CATEGORIES).map((cat) => (
                <button
                  key={cat.value}
                  onClick={() => handleCategoryChange(cat.value)}
                  className={`rounded-full px-4 py-2 text-sm font-medium transition-colors ${
                    (activeTab === "stories" ? selectedStoryCategory : selectedQuoteCategory) === cat.value
                      ? "bg-primary text-primary-foreground"
                      : "bg-muted text-muted-foreground hover:bg-muted/80"
                  }`}
                >
                  {cat.label}
                </button>
              ))}
            </div>
          </div>

          <TabsContent value="stories" className="mt-0">
            {isLoading ? (
              <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                {[1, 2, 3, 4, 5, 6].map((i) => (
                  <Card key={i} className="animate-pulse">
                    <CardHeader>
                      <div className="h-6 bg-muted rounded w-3/4 mb-2"></div>
                      <div className="h-4 bg-muted rounded w-1/2"></div>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-2">
                        <div className="h-4 bg-muted rounded"></div>
                        <div className="h-4 bg-muted rounded"></div>
                        <div className="h-4 bg-muted rounded w-5/6"></div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            ) : stories.length === 0 ? (
              <Card>
                <CardContent className="py-12 text-center">
                  <Heart className="mx-auto mb-4 h-12 w-12 text-muted-foreground" />
                  <p className="text-lg text-muted-foreground">No stories found in this category</p>
                  <p className="text-sm text-muted-foreground mt-2">Be the first to share your story!</p>
                </CardContent>
              </Card>
            ) : (
              <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                {stories.map((story) => (
                  <StoryCard
                    key={story.id}
                    story={story}
                    getCategoryColor={getCategoryColor}
                    onClick={() => setSelectedStoryId(story.id)}
                  />
                ))}
              </div>
            )}
          </TabsContent>

          <TabsContent value="quotes" className="mt-0">
            {quotes.length === 0 ? (
              <Card>
                <CardContent className="py-12 text-center">
                  <MessageCircle className="mx-auto mb-4 h-12 w-12 text-muted-foreground" />
                  <p className="text-lg text-muted-foreground">No quotes found in this category</p>
                </CardContent>
              </Card>
            ) : (
              <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                {quotes.map((quote) => (
                  <QuoteCard key={quote.id} quote={quote} />
                ))}
              </div>
            )}
          </TabsContent>
        </Tabs>

        {/* Create Story Modal */}
        <CreateStoryModal
          isOpen={showCreateStory}
          onClose={() => setShowCreateStory(false)}
          onSuccess={() => loadStories(selectedStoryCategory)}
        />

        {/* Create Quote Modal */}
        <CreateQuoteModal
          isOpen={showCreateQuote}
          onClose={() => setShowCreateQuote(false)}
          onSuccess={() => loadQuotes(selectedQuoteCategory)}
        />

        {/* Story Detail Modal */}
        <StoryDetailModal
          storyId={selectedStoryId}
          isOpen={!!selectedStoryId}
          onClose={() => setSelectedStoryId(null)}
          getCategoryColor={getCategoryColor}
        />
      </div>
    </div>
  );
}

function StoryCard({
  story,
  getCategoryColor,
  onClick
}: {
  story: Story;
  getCategoryColor: (cat: string) => string;
  onClick: () => void;
}) {
  return (
    <Card className="group hover:shadow-lg transition-shadow cursor-pointer" onClick={onClick}>
      <CardHeader>
        <div className="flex items-start justify-between gap-2 mb-2">
          <CardTitle className="text-xl line-clamp-2 group-hover:text-primary transition-colors">
            {story.title}
          </CardTitle>
          {story.featuredAt && (
            <Star className="h-5 w-5 text-yellow-500 flex-shrink-0" />
          )}
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <span className={`text-xs px-2 py-1 rounded-full ${getCategoryColor(story.category)}`}>
            {story.category.replace("_", " ")}
          </span>
        </div>
      </CardHeader>
      <CardContent>
        <p className="text-sm text-muted-foreground line-clamp-3 mb-4">
          {story.content}
        </p>
        <div className="flex items-center justify-between text-xs text-muted-foreground">
          <div className="flex items-center gap-1">
            <User className="h-3 w-3" />
            <span>{story.author?.displayName || "Anonymous"}</span>
          </div>
          <div className="flex items-center gap-3">
            <div className="flex items-center gap-1">
              <Eye className="h-3 w-3" />
              <span>{story.viewCount}</span>
            </div>
            <div className="flex items-center gap-1">
              <Calendar className="h-3 w-3" />
              <span>{format(new Date(story.createdAt), "MMM d")}</span>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}

function QuoteCard({ quote }: { quote: Quote }) {
  return (
    <Card className="group hover:shadow-lg transition-shadow relative overflow-hidden">
      <div className="absolute top-0 right-0 w-24 h-24 bg-primary/5 rounded-bl-full"></div>
      <CardContent className="pt-6 relative">
        <MessageCircle className="h-8 w-8 text-primary/20 mb-4" />
        <p className="text-lg font-medium mb-4 leading-relaxed">
          "{quote.text}"
        </p>
        <div className="flex items-center justify-between">
          <p className="text-sm text-muted-foreground italic">
            {quote.author ? `— ${quote.author}` : "— Anonymous"}
          </p>
          {quote.isFeatured && (
            <Star className="h-4 w-4 text-yellow-500" />
          )}
        </div>
      </CardContent>
    </Card>
  );
}


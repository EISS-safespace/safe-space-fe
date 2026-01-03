"use client";

import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/Card";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/Button";
import { Switch } from "@/components/ui/switch";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import toast from "react-hot-toast";
import { Shield, Eye, MessageSquare, Loader2 } from "lucide-react";

export function PrivacySettings() {
  const [isLoading, setIsLoading] = useState(false);
  const [settings, setSettings] = useState({
    profileVisibility: "public" as "public" | "friends" | "private",
    showEmail: false,
    showLocation: true,
    allowMessagesFrom: "everyone" as "everyone" | "friends" | "none",
    contentWarnings: true,
    blurSensitiveContent: true,
    defaultAnonymous: false,
  });

  const handleSave = async () => {
    setIsLoading(true);
    try {
      // TODO: Call API to save privacy settings
      await new Promise((resolve) => setTimeout(resolve, 1000));
      toast.success("Privacy settings updated!");
    } catch (error) {
      toast.error("Failed to update settings");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Shield className="h-5 w-5" />
          Privacy & Safety
        </CardTitle>
        <CardDescription>Control who can see your information and interact with you</CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        {/* Profile Visibility */}
        <div className="space-y-4">
          <div>
            <h3 className="text-sm font-medium mb-3 flex items-center gap-2">
              <Eye className="h-4 w-4" />
              Profile Visibility
            </h3>
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <div className="space-y-0.5">
                  <Label>Who can see your profile</Label>
                  <p className="text-sm text-muted-foreground">Control who can view your profile information</p>
                </div>
                <Select
                  value={settings.profileVisibility}
                  onValueChange={(value: any) => setSettings({ ...settings, profileVisibility: value })}
                >
                  <SelectTrigger className="w-[140px]">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="public">Everyone</SelectItem>
                    <SelectItem value="friends">Friends Only</SelectItem>
                    <SelectItem value="private">Only Me</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="flex items-center justify-between">
                <div className="space-y-0.5">
                  <Label htmlFor="showEmail">Show email address</Label>
                  <p className="text-sm text-muted-foreground">Display your email on your profile</p>
                </div>
                <Switch
                  id="showEmail"
                  checked={settings.showEmail}
                  onCheckedChange={(checked) => setSettings({ ...settings, showEmail: checked })}
                />
              </div>

              <div className="flex items-center justify-between">
                <div className="space-y-0.5">
                  <Label htmlFor="showLocation">Show location</Label>
                  <p className="text-sm text-muted-foreground">Display your location on your profile</p>
                </div>
                <Switch
                  id="showLocation"
                  checked={settings.showLocation}
                  onCheckedChange={(checked) => setSettings({ ...settings, showLocation: checked })}
                />
              </div>
            </div>
          </div>
        </div>

        {/* Messaging */}
        <div className="space-y-4 border-t pt-6">
          <div>
            <h3 className="text-sm font-medium mb-3 flex items-center gap-2">
              <MessageSquare className="h-4 w-4" />
              Messaging
            </h3>
            <div className="flex items-center justify-between">
              <div className="space-y-0.5">
                <Label>Who can message you</Label>
                <p className="text-sm text-muted-foreground">Control who can send you direct messages</p>
              </div>
              <Select
                value={settings.allowMessagesFrom}
                onValueChange={(value: any) => setSettings({ ...settings, allowMessagesFrom: value })}
              >
                <SelectTrigger className="w-[140px]">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="everyone">Everyone</SelectItem>
                  <SelectItem value="friends">Friends Only</SelectItem>
                  <SelectItem value="none">No One</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
        </div>

        {/* Content Safety */}
        <div className="space-y-4 border-t pt-6">
          <div>
            <h3 className="text-sm font-medium mb-3">Content Safety</h3>
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <div className="space-y-0.5">
                  <Label htmlFor="contentWarnings">Show content warnings</Label>
                  <p className="text-sm text-muted-foreground">Display warnings for potentially triggering content</p>
                </div>
                <Switch
                  id="contentWarnings"
                  checked={settings.contentWarnings}
                  onCheckedChange={(checked) => setSettings({ ...settings, contentWarnings: checked })}
                />
              </div>

              <div className="flex items-center justify-between">
                <div className="space-y-0.5">
                  <Label htmlFor="blurSensitive">Blur sensitive content</Label>
                  <p className="text-sm text-muted-foreground">Automatically blur potentially sensitive images</p>
                </div>
                <Switch
                  id="blurSensitive"
                  checked={settings.blurSensitiveContent}
                  onCheckedChange={(checked) => setSettings({ ...settings, blurSensitiveContent: checked })}
                />
              </div>

              <div className="flex items-center justify-between">
                <div className="space-y-0.5">
                  <Label htmlFor="defaultAnonymous">Post anonymously by default</Label>
                  <p className="text-sm text-muted-foreground">Use anonymous identity when creating posts</p>
                </div>
                <Switch
                  id="defaultAnonymous"
                  checked={settings.defaultAnonymous}
                  onCheckedChange={(checked) => setSettings({ ...settings, defaultAnonymous: checked })}
                />
              </div>
            </div>
          </div>
        </div>

        <Button onClick={handleSave} disabled={isLoading} className="w-full sm:w-auto">
          {isLoading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
          Save Privacy Settings
        </Button>
      </CardContent>
    </Card>
  );
}


"use client";

import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/Card";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/Button";
import { Switch } from "@/components/ui/switch";
import toast from "react-hot-toast";
import { Bell, Mail, Smartphone, Loader2, MessageCircle, Heart, AtSign } from "lucide-react";

export function NotificationSettings() {
  const [isLoading, setIsLoading] = useState(false);
  const [settings, setSettings] = useState({
    emailNotifications: true,
    pushNotifications: true,
    notifyOnComment: true,
    notifyOnReaction: true,
    notifyOnMessage: true,
    notifyOnMention: true,
  });

  const handleSave = async () => {
    setIsLoading(true);
    try {
      // TODO: Call API to save notification settings
      await new Promise((resolve) => setTimeout(resolve, 1000));
      toast.success("Notification settings updated!");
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
          <Bell className="h-5 w-5" />
          Notifications
        </CardTitle>
        <CardDescription>Manage how you receive notifications</CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        {/* Notification Channels */}
        <div className="space-y-4">
          <div>
            <h3 className="text-sm font-medium mb-3">Notification Channels</h3>
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <div className="space-y-0.5">
                  <Label htmlFor="emailNotif" className="flex items-center gap-2">
                    <Mail className="h-4 w-4" />
                    Email notifications
                  </Label>
                  <p className="text-sm text-muted-foreground">Receive notifications via email</p>
                </div>
                <Switch
                  id="emailNotif"
                  checked={settings.emailNotifications}
                  onCheckedChange={(checked) => setSettings({ ...settings, emailNotifications: checked })}
                />
              </div>

              <div className="flex items-center justify-between">
                <div className="space-y-0.5">
                  <Label htmlFor="pushNotif" className="flex items-center gap-2">
                    <Smartphone className="h-4 w-4" />
                    Push notifications
                  </Label>
                  <p className="text-sm text-muted-foreground">Receive push notifications in your browser</p>
                </div>
                <Switch
                  id="pushNotif"
                  checked={settings.pushNotifications}
                  onCheckedChange={(checked) => setSettings({ ...settings, pushNotifications: checked })}
                />
              </div>
            </div>
          </div>
        </div>

        {/* Activity Notifications */}
        <div className="space-y-4 border-t pt-6">
          <div>
            <h3 className="text-sm font-medium mb-3">Activity Notifications</h3>
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <div className="space-y-0.5">
                  <Label htmlFor="notifyComment" className="flex items-center gap-2">
                    <MessageCircle className="h-4 w-4" />
                    Comments on your posts
                  </Label>
                  <p className="text-sm text-muted-foreground">When someone comments on your post</p>
                </div>
                <Switch
                  id="notifyComment"
                  checked={settings.notifyOnComment}
                  onCheckedChange={(checked) => setSettings({ ...settings, notifyOnComment: checked })}
                />
              </div>

              <div className="flex items-center justify-between">
                <div className="space-y-0.5">
                  <Label htmlFor="notifyReaction" className="flex items-center gap-2">
                    <Heart className="h-4 w-4" />
                    Reactions to your posts
                  </Label>
                  <p className="text-sm text-muted-foreground">When someone reacts to your post</p>
                </div>
                <Switch
                  id="notifyReaction"
                  checked={settings.notifyOnReaction}
                  onCheckedChange={(checked) => setSettings({ ...settings, notifyOnReaction: checked })}
                />
              </div>

              <div className="flex items-center justify-between">
                <div className="space-y-0.5">
                  <Label htmlFor="notifyMessage" className="flex items-center gap-2">
                    <MessageCircle className="h-4 w-4" />
                    Direct messages
                  </Label>
                  <p className="text-sm text-muted-foreground">When you receive a new message</p>
                </div>
                <Switch
                  id="notifyMessage"
                  checked={settings.notifyOnMessage}
                  onCheckedChange={(checked) => setSettings({ ...settings, notifyOnMessage: checked })}
                />
              </div>

              <div className="flex items-center justify-between">
                <div className="space-y-0.5">
                  <Label htmlFor="notifyMention" className="flex items-center gap-2">
                    <AtSign className="h-4 w-4" />
                    Mentions
                  </Label>
                  <p className="text-sm text-muted-foreground">When someone mentions you in a post or comment</p>
                </div>
                <Switch
                  id="notifyMention"
                  checked={settings.notifyOnMention}
                  onCheckedChange={(checked) => setSettings({ ...settings, notifyOnMention: checked })}
                />
              </div>
            </div>
          </div>
        </div>

        <Button onClick={handleSave} disabled={isLoading} className="w-full sm:w-auto">
          {isLoading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
          Save Notification Settings
        </Button>
      </CardContent>
    </Card>
  );
}


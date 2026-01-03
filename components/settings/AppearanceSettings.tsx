"use client";

import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/Card";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/Button";
import { Switch } from "@/components/ui/switch";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { useThemeStore } from "@/lib/store/themeStore";
import toast from "react-hot-toast";
import { Palette, Sun, Moon, Monitor, Type, Zap, Loader2 } from "lucide-react";

export function AppearanceSettings() {
  const { theme, setTheme } = useThemeStore();
  const [isLoading, setIsLoading] = useState(false);
  const [settings, setSettings] = useState({
    fontSize: "medium" as "small" | "medium" | "large",
    reducedMotion: false,
  });

  const handleSave = async () => {
    setIsLoading(true);
    try {
      // TODO: Call API to save appearance settings
      await new Promise((resolve) => setTimeout(resolve, 1000));
      toast.success("Appearance settings updated!");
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
          <Palette className="h-5 w-5" />
          Appearance
        </CardTitle>
        <CardDescription>Customize how SafeSpace looks and feels</CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        {/* Theme Selection */}
        <div className="space-y-4">
          <div>
            <h3 className="text-sm font-medium mb-3">Theme</h3>
            <RadioGroup value={theme} onValueChange={(value: any) => setTheme(value)} className="grid grid-cols-3 gap-4">
              <div>
                <RadioGroupItem value="light" id="light" className="peer sr-only" />
                <Label
                  htmlFor="light"
                  className="flex flex-col items-center justify-between rounded-md border-2 border-muted bg-popover p-4 hover:bg-accent hover:text-accent-foreground peer-data-[state=checked]:border-primary [&:has([data-state=checked])]:border-primary cursor-pointer"
                >
                  <Sun className="mb-3 h-6 w-6" />
                  <span className="text-sm font-medium">Light</span>
                </Label>
              </div>
              <div>
                <RadioGroupItem value="dark" id="dark" className="peer sr-only" />
                <Label
                  htmlFor="dark"
                  className="flex flex-col items-center justify-between rounded-md border-2 border-muted bg-popover p-4 hover:bg-accent hover:text-accent-foreground peer-data-[state=checked]:border-primary [&:has([data-state=checked])]:border-primary cursor-pointer"
                >
                  <Moon className="mb-3 h-6 w-6" />
                  <span className="text-sm font-medium">Dark</span>
                </Label>
              </div>
              <div>
                <RadioGroupItem value="auto" id="auto" className="peer sr-only" disabled />
                <Label
                  htmlFor="auto"
                  className="flex flex-col items-center justify-between rounded-md border-2 border-muted bg-popover p-4 opacity-50 cursor-not-allowed"
                >
                  <Monitor className="mb-3 h-6 w-6" />
                  <span className="text-sm font-medium">Auto</span>
                  <span className="text-xs text-muted-foreground mt-1">Coming soon</span>
                </Label>
              </div>
            </RadioGroup>
          </div>
        </div>

        {/* Font Size */}
        <div className="space-y-4 border-t pt-6">
          <div>
            <h3 className="text-sm font-medium mb-3 flex items-center gap-2">
              <Type className="h-4 w-4" />
              Font Size
            </h3>
            <RadioGroup
              value={settings.fontSize}
              onValueChange={(value: any) => setSettings({ ...settings, fontSize: value })}
              className="grid grid-cols-3 gap-4"
            >
              <div>
                <RadioGroupItem value="small" id="small" className="peer sr-only" />
                <Label
                  htmlFor="small"
                  className="flex flex-col items-center justify-between rounded-md border-2 border-muted bg-popover p-4 hover:bg-accent hover:text-accent-foreground peer-data-[state=checked]:border-primary [&:has([data-state=checked])]:border-primary cursor-pointer"
                >
                  <span className="text-xs font-medium">Aa</span>
                  <span className="text-xs text-muted-foreground mt-2">Small</span>
                </Label>
              </div>
              <div>
                <RadioGroupItem value="medium" id="medium" className="peer sr-only" />
                <Label
                  htmlFor="medium"
                  className="flex flex-col items-center justify-between rounded-md border-2 border-muted bg-popover p-4 hover:bg-accent hover:text-accent-foreground peer-data-[state=checked]:border-primary [&:has([data-state=checked])]:border-primary cursor-pointer"
                >
                  <span className="text-sm font-medium">Aa</span>
                  <span className="text-xs text-muted-foreground mt-2">Medium</span>
                </Label>
              </div>
              <div>
                <RadioGroupItem value="large" id="large" className="peer sr-only" />
                <Label
                  htmlFor="large"
                  className="flex flex-col items-center justify-between rounded-md border-2 border-muted bg-popover p-4 hover:bg-accent hover:text-accent-foreground peer-data-[state=checked]:border-primary [&:has([data-state=checked])]:border-primary cursor-pointer"
                >
                  <span className="text-base font-medium">Aa</span>
                  <span className="text-xs text-muted-foreground mt-2">Large</span>
                </Label>
              </div>
            </RadioGroup>
          </div>
        </div>

        {/* Accessibility */}
        <div className="space-y-4 border-t pt-6">
          <div>
            <h3 className="text-sm font-medium mb-3">Accessibility</h3>
            <div className="flex items-center justify-between">
              <div className="space-y-0.5">
                <Label htmlFor="reducedMotion" className="flex items-center gap-2">
                  <Zap className="h-4 w-4" />
                  Reduce motion
                </Label>
                <p className="text-sm text-muted-foreground">Minimize animations and transitions</p>
              </div>
              <Switch
                id="reducedMotion"
                checked={settings.reducedMotion}
                onCheckedChange={(checked) => setSettings({ ...settings, reducedMotion: checked })}
              />
            </div>
          </div>
        </div>

        <Button onClick={handleSave} disabled={isLoading} className="w-full sm:w-auto">
          {isLoading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
          Save Appearance Settings
        </Button>
      </CardContent>
    </Card>
  );
}


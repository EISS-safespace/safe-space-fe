"use client";

import { useState } from "react";
import { Phone, MessageCircle, Heart, AlertCircle, ExternalLink } from "lucide-react";

export default function CrisisSupportPage() {
  const [checkedIn, setCheckedIn] = useState(false);

  const emergencyContacts = [
    {
      name: "Samaritans",
      phone: "116 123",
      description: "24/7 emotional support for anyone in distress",
      available: "24/7",
      icon: Phone,
    },
    {
      name: "Crisis Text Line",
      phone: "Text SHOUT to 85258",
      description: "Free, confidential support via text message",
      available: "24/7",
      icon: MessageCircle,
    },
    {
      name: "NHS 111",
      phone: "111",
      description: "Urgent medical help and advice",
      available: "24/7",
      icon: Phone,
    },
    {
      name: "Emergency Services",
      phone: "999",
      description: "For life-threatening emergencies",
      available: "24/7",
      icon: AlertCircle,
      urgent: true,
    },
    {
      name: "CALM (Campaign Against Living Miserably)",
      phone: "0800 58 58 58",
      description: "Support for men in crisis",
      available: "5pm - midnight daily",
      icon: Phone,
    },
    {
      name: "Papyrus HOPELINEUK",
      phone: "0800 068 4141",
      description: "Support for young people under 35",
      available: "9am - midnight daily",
      icon: Phone,
    },
  ];

  const onlineResources = [
    {
      name: "Mind",
      url: "https://www.mind.org.uk",
      description: "Mental health information and support",
    },
    {
      name: "Rethink Mental Illness",
      url: "https://www.rethink.org",
      description: "Expert advice and information services",
    },
    {
      name: "YoungMinds",
      url: "https://www.youngminds.org.uk",
      description: "Mental health support for young people",
    },
  ];

  return (
    <div className="w-full max-w-3xl px-4 py-8 lg:px-8">
        {/* Header */}
        <div className="mb-6 rounded-lg border border-red-500/30 bg-red-500/5 p-5">
          <div className="flex items-start gap-3">
            <div className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-full bg-red-500 text-white">
              <Heart className="h-5 w-5" />
            </div>
            <div className="flex-1">
              <h1 className="mb-1 text-xl font-semibold text-red-600 dark:text-red-400">
                Crisis Support
              </h1>
              <p className="text-sm text-muted-foreground">
                If you're in crisis or need immediate support, you're not alone. Help is available 24/7.
              </p>
            </div>
          </div>
        </div>

        {/* Wellness Check */}
        {!checkedIn && (
          <div className="mb-6 rounded-lg border border-border bg-card p-5 shadow-sm">
            <h2 className="mb-3 text-lg font-semibold">How are you feeling right now?</h2>
            <p className="mb-4 text-sm text-muted-foreground">
              We care about your wellbeing. Please let us know if you need immediate support.
            </p>
            <div className="flex flex-col gap-2 sm:flex-row">
              <button
                onClick={() => setCheckedIn(true)}
                className="flex-1 rounded-lg border border-green-500/30 bg-green-500/10 px-4 py-2.5 text-sm font-medium text-green-600 transition-colors hover:bg-green-500/20 dark:text-green-400"
              >
                I'm okay, just browsing
              </button>
              <button
                onClick={() => {
                  setCheckedIn(true);
                  // Scroll to emergency contacts
                  document.getElementById("emergency-contacts")?.scrollIntoView({ behavior: "smooth" });
                }}
                className="flex-1 rounded-lg border border-red-500/30 bg-red-500/10 px-4 py-2.5 text-sm font-medium text-red-600 transition-colors hover:bg-red-500/20 dark:text-red-400"
              >
                I need help now
              </button>
            </div>
          </div>
        )}

        {/* Emergency Contacts */}
        <div id="emergency-contacts" className="mb-6">
          <h2 className="mb-4 text-lg font-semibold">Emergency Contacts (UK)</h2>
          <div className="grid gap-3 sm:grid-cols-2">
            {emergencyContacts.map((contact) => {
              const Icon = contact.icon;
              return (
                <div
                  key={contact.name}
                  className={`rounded-lg border p-3.5 transition-all hover:shadow-md ${
                    contact.urgent
                      ? "border-red-500/30 bg-red-500/5"
                      : "border-border bg-card"
                  }`}
                >
                  <div className="mb-2 flex items-start gap-2.5">
                    <div
                      className={`flex h-9 w-9 flex-shrink-0 items-center justify-center rounded-full ${
                        contact.urgent
                          ? "bg-red-500 text-white"
                          : "bg-primary/10 text-primary"
                      }`}
                    >
                      <Icon className="h-4 w-4" />
                    </div>
                    <div className="flex-1">
                      <h3 className="text-sm font-semibold">{contact.name}</h3>
                      <a
                        href={`tel:${contact.phone.replace(/\s/g, "")}`}
                        className={`text-base font-semibold ${
                          contact.urgent
                            ? "text-red-600 dark:text-red-400"
                            : "text-primary"
                        }`}
                      >
                        {contact.phone}
                      </a>
                    </div>
                  </div>
                  <p className="mb-1.5 text-xs text-muted-foreground">
                    {contact.description}
                  </p>
                  <p className="text-xs text-muted-foreground/70">
                    Available: {contact.available}
                  </p>
                </div>
              );
            })}
          </div>
        </div>

        {/* Online Resources */}
        <div className="mb-6">
          <h2 className="mb-4 text-lg font-semibold">Online Resources</h2>
          <div className="space-y-2.5">
            {onlineResources.map((resource) => (
              <a
                key={resource.name}
                href={resource.url}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between rounded-lg border border-border bg-card p-3.5 transition-all hover:border-primary hover:shadow-md"
              >
                <div>
                  <h3 className="text-sm font-semibold">{resource.name}</h3>
                  <p className="text-xs text-muted-foreground">
                    {resource.description}
                  </p>
                </div>
                <ExternalLink className="h-4 w-4 flex-shrink-0 text-muted-foreground" />
              </a>
            ))}
          </div>
        </div>

        {/* Safety Tips */}
        <div className="rounded-lg border border-border bg-card p-5">
          <h2 className="mb-3 text-lg font-semibold">Immediate Safety Tips</h2>
          <ul className="space-y-2.5 text-muted-foreground">
            <li className="flex items-start gap-2.5">
              <div className="mt-1 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-primary" />
              <span className="text-xs">
                <strong className="text-foreground">Remove immediate dangers:</strong> If you have access to means of self-harm, try to remove them or move to a safer location.
              </span>
            </li>
            <li className="flex items-start gap-2.5">
              <div className="mt-1 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-primary" />
              <span className="text-xs">
                <strong className="text-foreground">Reach out:</strong> Call one of the helplines above or text a trusted friend or family member.
              </span>
            </li>
            <li className="flex items-start gap-2.5">
              <div className="mt-1 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-primary" />
              <span className="text-xs">
                <strong className="text-foreground">Stay with someone:</strong> If possible, be around other people. Go to a public place or call someone to be with you.
              </span>
            </li>
            <li className="flex items-start gap-2.5">
              <div className="mt-1 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-primary" />
              <span className="text-xs">
                <strong className="text-foreground">Distract yourself:</strong> Try grounding techniques like the 5-4-3-2-1 method (name 5 things you see, 4 you can touch, 3 you hear, 2 you smell, 1 you taste).
              </span>
            </li>
            <li className="flex items-start gap-2.5">
              <div className="mt-1 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-primary" />
              <span className="text-xs">
                <strong className="text-foreground">Emergency services:</strong> If you're in immediate danger, call 999 or go to your nearest A&E.
              </span>
            </li>
          </ul>
        </div>

        {/* Reminder */}
        <div className="mt-6 rounded-lg border border-primary/30 bg-primary/5 p-5 text-center">
          <Heart className="mx-auto mb-2 h-6 w-6 text-primary" />
          <p className="text-base font-medium">
            You matter. Your life has value. Help is available.
          </p>
          <p className="mt-1.5 text-xs text-muted-foreground">
            These feelings are temporary, even though they don't feel that way right now.
          </p>
        </div>
      </div>
  );
}


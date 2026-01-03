"use client";

import Link from "next/link";
import { Button } from "@/components/ui/Button";
import { Heart, MessageCircle, Shield, Users } from "lucide-react";

export default function Home() {
  return (
    <>
      <div className="z-10 w-full max-w-5xl px-5 xl:px-0">
        {/* Hero Section */}
        <div className="text-center">
          <h1
            className="animate-fade-up bg-gradient-to-br from-foreground to-muted-foreground bg-clip-text text-center font-display text-4xl font-bold tracking-[-0.02em] text-transparent opacity-0 drop-shadow-sm [text-wrap:balance] md:text-7xl md:leading-[5rem]"
            style={{ animationDelay: "0.15s", animationFillMode: "forwards" }}
          >
            SafeSpace
          </h1>
          <p
            className="mt-6 animate-fade-up text-center text-muted-foreground opacity-0 [text-wrap:balance] md:text-xl"
            style={{ animationDelay: "0.25s", animationFillMode: "forwards" }}
          >
            A safe, supportive community for mental health and wellness
          </p>
          <p
            className="mt-4 animate-fade-up text-center text-muted-foreground/80 opacity-0 [text-wrap:balance]"
            style={{ animationDelay: "0.35s", animationFillMode: "forwards" }}
          >
            Share your journey, find support, and connect with others who
            understand
          </p>

          {/* CTA Buttons */}
          <div
            className="mt-8 flex animate-fade-up justify-center gap-4 opacity-0"
            style={{ animationDelay: "0.45s", animationFillMode: "forwards" }}
          >
            <Link href="/register">
              <Button size="lg">Get Started</Button>
            </Link>
            <Link href="/login">
              <Button variant="outline" size="lg">
                Sign In
              </Button>
            </Link>
          </div>
        </div>

        {/* Features Grid */}
        <div
          className="mt-20 grid animate-fade-up gap-8 opacity-0 md:grid-cols-2 lg:grid-cols-4"
          style={{ animationDelay: "0.55s", animationFillMode: "forwards" }}
        >
          <FeatureCard
            icon={<Shield className="h-8 w-8 text-primary" />}
            title="Safe & Anonymous"
            description="Share your thoughts anonymously with our dual identity system"
          />
          <FeatureCard
            icon={<Users className="h-8 w-8 text-primary" />}
            title="Supportive Community"
            description="Connect with others who understand your journey"
          />
          <FeatureCard
            icon={<MessageCircle className="h-8 w-8 text-primary" />}
            title="Real-time Chat"
            description="Get support when you need it through our chat system"
          />
          <FeatureCard
            icon={<Heart className="h-8 w-8 text-primary" />}
            title="Hope Wall"
            description="Read inspiring recovery stories and share your own"
          />
        </div>
      </div>
    </>
  );
}

function FeatureCard({
  icon,
  title,
  description,
}: {
  icon: React.ReactNode;
  title: string;
  description: string;
}) {
  return (
    <div className="rounded-lg border border-border bg-card p-6 shadow-sm transition-shadow hover:shadow-md">
      <div className="mb-4">{icon}</div>
      <h3 className="mb-2 font-display text-lg font-semibold text-card-foreground">
        {title}
      </h3>
      <p className="text-sm text-muted-foreground">{description}</p>
    </div>
  );
}


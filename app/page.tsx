"use client";

import Link from "next/link";
import { Button } from "@/components/ui/Button";
import { Heart, MessageCircle, Shield, Users, Lock, TrendingUp, Star } from "lucide-react";

// Feature Card Component
function FeatureCard({
  icon,
  title,
  description,
  gradient,
}: {
  icon: React.ReactNode;
  title: string;
  description: string;
  gradient: string;
}) {
  return (
    <div className="group relative overflow-hidden rounded-2xl border border-border bg-card p-6 shadow-sm transition-all duration-300 hover:scale-105 hover:shadow-xl">
      <div className={`mb-4 inline-flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br ${gradient}`}>
        {icon}
      </div>
      <h3 className="mb-2 font-display text-lg font-semibold text-card-foreground">
        {title}
      </h3>
      <p className="text-sm text-muted-foreground">{description}</p>
      <div className={`absolute inset-0 bg-gradient-to-br ${gradient} opacity-0 transition-opacity duration-300 group-hover:opacity-5`} />
    </div>
  );
}

export default function Home() {
  return (
    <div className="relative min-h-screen w-full overflow-x-hidden">
      {/* Animated Background Gradients */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute -left-1/4 top-0 h-96 w-96 animate-pulse rounded-full bg-gradient-to-br from-purple-500/20 to-pink-500/20 blur-3xl" />
        <div className="absolute -right-1/4 top-1/4 h-96 w-96 animate-pulse rounded-full bg-gradient-to-br from-blue-500/20 to-cyan-500/20 blur-3xl" style={{ animationDelay: "2s" }} />
        <div className="absolute left-1/2 top-1/2 h-96 w-96 -translate-x-1/2 animate-pulse rounded-full bg-gradient-to-br from-green-500/10 to-emerald-500/10 blur-3xl" style={{ animationDelay: "4s" }} />
      </div>

      <div className="relative z-10 mx-auto w-full max-w-7xl px-4 py-12 sm:px-6 md:py-20 lg:px-8">
        {/* Hero Section */}
        <div className="mb-16 text-center md:mb-20">
          <h1
            className="animate-fade-up bg-gradient-to-br from-foreground to-muted-foreground bg-clip-text px-4 font-display text-5xl font-bold tracking-[-0.02em] text-transparent opacity-0 drop-shadow-sm [text-wrap:balance] sm:text-6xl md:text-7xl lg:text-8xl md:leading-[5rem]"
            style={{ animationDelay: "0.1s", animationFillMode: "forwards" }}
          >
            SafeSpace
          </h1>

          <p
            className="mx-auto mt-6 max-w-2xl animate-fade-up px-4 text-xl text-muted-foreground opacity-0 [text-wrap:balance] sm:mt-8 sm:text-2xl md:text-3xl"
            style={{ animationDelay: "0.2s", animationFillMode: "forwards" }}
          >
            A safe, supportive community for mental health and wellness
          </p>

          <p
            className="mx-auto mt-4 max-w-xl animate-fade-up px-4 text-base text-muted-foreground/80 opacity-0 [text-wrap:balance] sm:mt-5 sm:text-lg md:text-xl"
            style={{ animationDelay: "0.3s", animationFillMode: "forwards" }}
          >
            Share your journey, find support, and connect with others who understand
          </p>

          {/* Trust Indicators */}
          <div
            className="mt-8 flex animate-fade-up flex-wrap justify-center gap-5 px-4 opacity-0 sm:mt-10 sm:gap-8"
            style={{ animationDelay: "0.4s", animationFillMode: "forwards" }}
          >
            <div className="flex items-center gap-2 text-sm text-muted-foreground sm:text-base">
              <Shield className="h-5 w-5 text-green-500 sm:h-6 sm:w-6" />
              <span>100% Anonymous</span>
            </div>
            <div className="flex items-center gap-2 text-sm text-muted-foreground sm:text-base">
              <Lock className="h-5 w-5 text-blue-500 sm:h-6 sm:w-6" />
              <span>Secure & Private</span>
            </div>
            <div className="flex items-center gap-2 text-sm text-muted-foreground sm:text-base">
              <Heart className="h-5 w-5 text-red-500 sm:h-6 sm:w-6" />
              <span>Supportive Community</span>
            </div>
          </div>

          {/* CTA Buttons */}
          <div
            className="mt-10 flex animate-fade-up flex-col justify-center gap-3 px-4 opacity-0 sm:flex-row sm:gap-4 sm:mt-12"
            style={{ animationDelay: "0.5s", animationFillMode: "forwards" }}
          >
            <Link href="/register">
              <Button size="lg" className="w-full shadow-lg sm:w-auto">
                Get Started Free
              </Button>
            </Link>
            <Link href="/login">
              <Button variant="outline" size="lg" className="w-full sm:w-auto">
                Sign In
              </Button>
            </Link>
          </div>
        </div>

        {/* Features Grid */}
        <div
          className="mb-16 grid animate-fade-up gap-4 opacity-0 sm:grid-cols-2 sm:gap-6 lg:grid-cols-4 md:mb-24"
          style={{ animationDelay: "0.7s", animationFillMode: "forwards" }}
        >
          <FeatureCard
            icon={<Shield className="h-6 w-6 text-white" />}
            title="Dual Identity System"
            description="Share your thoughts anonymously with our unique dual identity system"
            gradient="from-purple-500 to-pink-500"
          />
          <FeatureCard
            icon={<TrendingUp className="h-6 w-6 text-white" />}
            title="Mood Tracking"
            description="Track your mental health journey with our comprehensive mood tracker"
            gradient="from-blue-500 to-cyan-500"
          />
          <FeatureCard
            icon={<Users className="h-6 w-6 text-white" />}
            title="Community Support"
            description="Connect with others who understand your journey in a safe space"
            gradient="from-green-500 to-emerald-500"
          />
          <FeatureCard
            icon={<Heart className="h-6 w-6 text-white" />}
            title="Hope Wall"
            description="Read inspiring recovery stories and share your own victories"
            gradient="from-red-500 to-orange-500"
          />
        </div>

        {/* Final CTA */}
        <div className="relative mt-16 overflow-hidden rounded-2xl border border-purple-500/20 bg-gradient-to-br from-purple-500/10 via-pink-500/10 to-blue-500/10 p-6 text-center backdrop-blur-sm sm:p-8 md:mt-24 md:rounded-3xl md:p-12">
          <h2 className="mb-3 font-display text-2xl font-bold text-card-foreground sm:mb-4 sm:text-3xl md:text-4xl lg:text-5xl">
            Ready to Start Your Journey?
          </h2>
          <p className="mb-6 text-base text-muted-foreground sm:mb-8 sm:text-lg md:text-xl">
            Join thousands of others finding support and healing in SafeSpace
          </p>
          <div className="flex flex-col justify-center gap-3 sm:flex-row sm:gap-4">
            <Link href="/register">
              <Button size="lg" className="w-full shadow-lg sm:w-auto">
                Create Free Account
              </Button>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}


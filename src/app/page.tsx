"use client"

import { ThemeProvider } from "@/providers/ThemeProvider";
import { BookOpen, Building, Crown, DollarSign, Rocket, Sparkles, Zap } from "lucide-react";
import NavbarLayoutFloatingOverlay from '@/components/navbar/NavbarLayoutFloatingOverlay/NavbarLayoutFloatingOverlay';
import HeroSplit from '@/components/sections/hero/HeroSplit';
import FeatureCardOne from '@/components/sections/feature/FeatureCardOne';
import PricingCardTwo from '@/components/sections/pricing/PricingCardTwo';
import BlogCardOne from '@/components/sections/blog/BlogCardOne';
import ContactSplitForm from '@/components/sections/contact/ContactSplitForm';
import FooterBase from '@/components/sections/footer/FooterBase';

export default function Home() {
  return (
    <ThemeProvider
      defaultButtonVariant="slide-background"
      defaultTextAnimation="background-highlight"
      borderRadius="rounded"
    >
      <div id="nav" data-section="nav">
        <NavbarLayoutFloatingOverlay
          navItems={[
            { name: "Features", id: "features" },
            { name: "Pricing", id: "pricing" },
            { name: "Blog", id: "blog" },
            { name: "Contact", id: "contact" }
          ]}
          brandName="SaaSify"
          button={{
            text: "Start Free Trial",
            href: "https://app.saasify.com/signup"
          }}
        />
      </div>

      <div id="hero" data-section="hero">
        <HeroSplit
          title="Scale Your Business with Smart SaaS Solutions"
          description="Powerful automation, analytics, and integration tools that help modern businesses streamline operations and accelerate growth."
          tag="New Platform"
          tagIcon={Sparkles}
          buttons={[
            {
              text: "Start Free Trial",
              href: "https://app.saasify.com/signup"
            },
            {
              text: "Watch Demo",
              href: "demo"
            }
          ]}
          imageSrc="https://images.pexels.com/photos/577195/pexels-photo-577195.jpeg?auto=compress&cs=tinysrgb&h=650&w=940"
          imageAlt="SaaSify dashboard interface"
          imagePosition="right"
        />
      </div>

      <div id="features" data-section="features">
        <FeatureCardOne
          title="Everything You Need to Succeed"
          description="Comprehensive tools and features designed to power your business operations"
          tag="Core Features"
          tagIcon={Zap}
          features={[
            {
              title: "Advanced Analytics",
              description: "Real-time insights and detailed reports to make data-driven decisions that accelerate your growth.",
              imageSrc: "https://images.pexels.com/photos/8068691/pexels-photo-8068691.jpeg?auto=compress&cs=tinysrgb&h=650&w=940",
              imageAlt: "Analytics dashboard"
            },
            {
              title: "Seamless Integrations",
              description: "Connect with 100+ popular tools and services to create a unified workflow ecosystem.",
              imageSrc: "https://images.pexels.com/photos/584873/pexels-photo-584873.jpeg?auto=compress&cs=tinysrgb&h=650&w=940",
              imageAlt: "Integration connections"
            },
            {
              title: "Enterprise Security",
              description: "Bank-grade encryption and compliance standards to keep your data secure and protected.",
              imageSrc: "https://images.pexels.com/photos/30965500/pexels-photo-30965500.jpeg?auto=compress&cs=tinysrgb&h=650&w=940",
              imageAlt: "Security protection"
            }
          ]}
          buttons={[
            {
              text: "Explore Features",
              href: "features"
            }
          ]}
        />
      </div>

      <div id="pricing" data-section="pricing">
        <PricingCardTwo
          title="Simple, Transparent Pricing"
          description="Choose the perfect plan for your business needs with no hidden fees"
          tag="Pricing"
          tagIcon={DollarSign}
          plans={[
            {
              id: "starter",
              badge: "Perfect for startups",
              badgeIcon: Rocket,
              price: "$29/month",
              subtitle: "Essential features for growing businesses",
              buttons: [
                {
                  text: "Start Free Trial",
                  href: "https://app.saasify.com/signup"
                },
                {
                  text: "Learn More",
                  href: "pricing"
                }
              ],
              features: [
                "Up to 10 team members",
                "Basic analytics dashboard",
                "5 integrations included",
                "Email support",
                "1GB storage"
              ]
            },
            {
              id: "professional",
              badge: "Most Popular",
              badgeIcon: Crown,
              price: "$79/month",
              subtitle: "Advanced tools for scaling teams",
              buttons: [
                {
                  text: "Start Free Trial",
                  href: "https://app.saasify.com/signup"
                },
                {
                  text: "Contact Sales",
                  href: "contact"
                }
              ],
              features: [
                "Up to 50 team members",
                "Advanced analytics & reports",
                "Unlimited integrations",
                "Priority support",
                "10GB storage",
                "Custom workflows"
              ]
            },
            {
              id: "enterprise",
              badge: "For large organizations",
              badgeIcon: Building,
              price: "Custom",
              subtitle: "Tailored solutions for enterprise needs",
              buttons: [
                {
                  text: "Contact Sales",
                  href: "contact"
                },
                {
                  text: "Schedule Demo",
                  href: "demo"
                }
              ],
              features: [
                "Unlimited team members",
                "Custom analytics & dashboards",
                "White-label solutions",
                "24/7 dedicated support",
                "Unlimited storage",
                "Advanced security features"
              ]
            }
          ]}
        />
      </div>

      <div id="blog" data-section="blog">
        <BlogCardOne
          title="Latest Insights"
          description="Stay updated with the latest trends, tips, and insights from our team"
          tag="Blog"
          tagIcon={BookOpen}
          blogs={[
            {
              id: "1",
              category: "Automation",
              title: "10 Ways to Automate Your Business Workflows",
              excerpt: "Discover proven strategies to streamline your operations and reduce manual work with smart automation tools.",
              imageSrc: "https://images.pexels.com/photos/7362883/pexels-photo-7362883.jpeg?auto=compress&cs=tinysrgb&h=650&w=940",
              imageAlt: "Business automation workflow",
              authorName: "Sarah Chen",
              authorAvatar: "/placeholders/placeholder1.webp",
              date: "15 Jan 2025"
            },
            {
              id: "2",
              category: "Growth",
              title: "Scaling Your SaaS: From Startup to Enterprise",
              excerpt: "Learn how successful companies navigate the challenges of rapid growth and scale their operations effectively.",
              imageSrc: "https://images.pexels.com/photos/6289060/pexels-photo-6289060.jpeg?auto=compress&cs=tinysrgb&h=650&w=940",
              imageAlt: "Business growth scaling",
              authorName: "Marcus Rodriguez",
              authorAvatar: "/placeholders/placeholder1.webp",
              date: "12 Jan 2025"
            },
            {
              id: "3",
              category: "Productivity",
              title: "Maximizing Team Productivity in Remote Work",
              excerpt: "Essential strategies and tools to keep your distributed team engaged, productive, and aligned on goals.",
              imageSrc: "https://images.pexels.com/photos/34502059/pexels-photo-34502059.jpeg?auto=compress&cs=tinysrgb&h=650&w=940",
              imageAlt: "Remote team productivity",
              authorName: "Emily Watson",
              authorAvatar: "/placeholders/placeholder1.webp",
              date: "8 Jan 2025"
            }
          ]}
          buttons={[
            {
              text: "View All Articles",
              href: "blog"
            }
          ]}
        />
      </div>

      <div id="contact" data-section="contact">
        <ContactSplitForm
          title="Ready to Transform Your Business?"
          description="Get in touch with our team to learn how SaaSify can help you streamline operations and accelerate growth."
          inputs={[
            {
              name: "name",
              type: "text",
              placeholder: "Full Name",
              required: true
            },
            {
              name: "email",
              type: "email",
              placeholder: "Work Email",
              required: true
            },
            {
              name: "company",
              type: "text",
              placeholder: "Company Name",
              required: true
            },
            {
              name: "role",
              type: "text",
              placeholder: "Job Title",
              required: false
            }
          ]}
          textarea={{
            name: "message",
            placeholder: "Tell us about your business needs and goals...",
            rows: 4,
            required: true
          }}
          buttonText="Get Started"
          imageSrc="https://images.pexels.com/photos/34520939/pexels-photo-34520939.jpeg?auto=compress&cs=tinysrgb&h=650&w=940"
          imageAlt="Professional team collaboration"
          mediaPosition="right"
        />
      </div>

      <div id="footer" data-section="footer">
        <FooterBase
          columns={[
            {
              title: "Product",
              items: [
                {
                  label: "Features",
                  href: "features"
                },
                {
                  label: "Pricing",
                  href: "pricing"
                },
                {
                  label: "Integrations",
                  href: "integrations"
                },
                {
                  label: "API",
                  href: "api"
                }
              ]
            },
            {
              title: "Company",
              items: [
                {
                  label: "About",
                  href: "about"
                },
                {
                  label: "Blog",
                  href: "blog"
                },
                {
                  label: "Careers",
                  href: "careers"
                },
                {
                  label: "Contact",
                  href: "contact"
                }
              ]
            },
            {
              title: "Support",
              items: [
                {
                  label: "Help Center",
                  href: "https://help.saasify.com"
                },
                {
                  label: "Documentation",
                  href: "https://docs.saasify.com"
                },
                {
                  label: "Community",
                  href: "https://community.saasify.com"
                },
                {
                  label: "Status",
                  href: "https://status.saasify.com"
                }
              ]
            }
          ]}
          copyrightText="© 2025 | SaaSify"
        />
      </div>
    </ThemeProvider>
  );
}
import React from "react";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";
import { ThemeToggle } from "@/components/ui/theme-toggle";
import { Logo } from "@/components/ui/logo";

export default function PrivacyPolicy() {
  return (
    <div className="min-h-screen dark:bg-[#09090b] bg-[#fafafc] dark:text-zinc-200 text-[#0f172a] transition-colors duration-200">
      <header className="sticky top-0 z-50 dark:bg-[#09090b]/85 bg-[#fafafc]/85 backdrop-blur-md border-b dark:border-zinc-800 border-[#e2e8f0]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <Link href="/" className="group">
            <Logo size={32} textSize="base" />
          </Link>
          <div className="flex items-center gap-3">
            <ThemeToggle />
            <Link href="/">
              <Button variant="outline" size="sm">
                <ArrowLeft className="w-3.5 h-3.5 mr-1.5" />
                Back to Home
              </Button>
            </Link>
          </div>
        </div>
      </header>

      <main className="py-16 px-4 sm:px-6 lg:px-8 max-w-3xl mx-auto">
        <h1 className="text-3xl font-bold dark:text-white text-[#0f172a] mb-2">
          Privacy Policy
        </h1>
        <p className="text-xs dark:text-zinc-500 text-[#64748b] mb-8">
          Effective Date: {new Date().toLocaleDateString()}
        </p>

        <div className="space-y-6 text-sm dark:text-zinc-300 text-[#475569] leading-relaxed">
          <section className="p-6 rounded-2xl dark:bg-[#121215]/70 bg-white border dark:border-zinc-800 border-[#e2e8f0] shadow-sm">
            <h2 className="text-base font-semibold dark:text-white text-[#0f172a] mb-2">
              1. Information Collection
            </h2>
            <p>
              We collect information you provide directly to us when you
              register for an account, update your profile, or use our services.
              This may include your name, email address, and content you submit
              for processing.
            </p>
          </section>

          <section className="p-6 rounded-2xl dark:bg-[#121215]/70 bg-white border dark:border-zinc-800 border-[#e2e8f0] shadow-sm">
            <h2 className="text-base font-semibold dark:text-white text-[#0f172a] mb-2">
              2. Use of Information
            </h2>
            <p>
              The information we collect is used strictly to provide, maintain,
              and improve our services, to communicate with you, and to ensure
              technical functionality.
            </p>
          </section>

          <section className="p-6 rounded-2xl dark:bg-[#121215]/70 bg-white border dark:border-zinc-800 border-[#e2e8f0] shadow-sm">
            <h2 className="text-base font-semibold dark:text-white text-[#0f172a] mb-2">
              3. Data Sharing
            </h2>
            <p>
              We do not sell your personal data. We may share data with
              third-party service providers solely for the purpose of operating
              our infrastructure, subject to strict confidentiality agreements.
            </p>
          </section>

          <section className="p-6 rounded-2xl dark:bg-[#121215]/70 bg-white border dark:border-zinc-800 border-[#e2e8f0] shadow-sm">
            <h2 className="text-base font-semibold dark:text-white text-[#0f172a] mb-2">
              4. Security
            </h2>
            <p>
              We implement industry-standard security measures to protect your
              data. However, no electronic transmission is entirely secure, and
              we cannot guarantee absolute security.
            </p>
          </section>

          <section className="p-6 rounded-2xl dark:bg-[#121215]/70 bg-white border dark:border-zinc-800 border-[#e2e8f0] shadow-sm">
            <h2 className="text-base font-semibold dark:text-white text-[#0f172a] mb-2">
              5. Contact
            </h2>
            <p>
              If you have questions regarding this Privacy Policy, please
              contact our support team.
            </p>
          </section>
        </div>
      </main>
    </div>
  );
}

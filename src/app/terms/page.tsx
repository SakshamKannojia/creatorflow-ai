import React from "react";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";
import { ThemeToggle } from "@/components/ui/theme-toggle";
import { Logo } from "@/components/ui/logo";

export default function TermsAndConditions() {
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
          Terms and Conditions
        </h1>
        <p className="text-xs dark:text-zinc-500 text-[#64748b] mb-8">
          Effective Date: {new Date().toLocaleDateString()}
        </p>

        <div className="space-y-6 text-sm dark:text-zinc-300 text-[#475569] leading-relaxed">
          <section className="p-6 rounded-2xl dark:bg-[#121215]/70 bg-white border dark:border-zinc-800 border-[#e2e8f0] shadow-sm">
            <h2 className="text-base font-semibold dark:text-white text-[#0f172a] mb-2">
              1. Acceptance of Terms
            </h2>
            <p>
              By accessing or using CreatorFlow, you agree to be bound by these
              Terms and Conditions. If you disagree with any part of the terms,
              you do not have permission to access the service.
            </p>
          </section>

          <section className="p-6 rounded-2xl dark:bg-[#121215]/70 bg-white border dark:border-zinc-800 border-[#e2e8f0] shadow-sm">
            <h2 className="text-base font-semibold dark:text-white text-[#0f172a] mb-2">
              2. Use License
            </h2>
            <p>
              Permission is granted to temporarily access the materials
              (information or software) on CreatorFlow's website for personal,
              non-commercial transitory viewing only.
            </p>
          </section>

          <section className="p-6 rounded-2xl dark:bg-[#121215]/70 bg-white border dark:border-zinc-800 border-[#e2e8f0] shadow-sm">
            <h2 className="text-base font-semibold dark:text-white text-[#0f172a] mb-2">
              3. User Obligations
            </h2>
            <p>
              You agree to use the platform only for lawful purposes and in a
              way that does not infringe the rights of, restrict, or inhibit
              anyone else's use and enjoyment of the platform.
            </p>
          </section>

          <section className="p-6 rounded-2xl dark:bg-[#121215]/70 bg-white border dark:border-zinc-800 border-[#e2e8f0] shadow-sm">
            <h2 className="text-base font-semibold dark:text-white text-[#0f172a] mb-2">
              4. Limitations
            </h2>
            <p>
              In no event shall CreatorFlow or its suppliers be liable for any
              damages (including, without limitation, damages for loss of data
              or profit, or due to business interruption) arising out of the use
              or inability to use the materials on CreatorFlow's website.
            </p>
          </section>

          <section className="p-6 rounded-2xl dark:bg-[#121215]/70 bg-white border dark:border-zinc-800 border-[#e2e8f0] shadow-sm">
            <h2 className="text-base font-semibold dark:text-white text-[#0f172a] mb-2">
              5. Revisions and Errata
            </h2>
            <p>
              The materials appearing on CreatorFlow's website could include
              technical, typographical, or photographic errors. We do not
              warrant that any of the materials on its website are accurate,
              complete, or current.
            </p>
          </section>
        </div>
      </main>
    </div>
  );
}

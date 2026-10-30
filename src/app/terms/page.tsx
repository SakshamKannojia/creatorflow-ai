import React from "react";
import Link from "next/link";
import { Sparkles, ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";
import { ThemeToggle } from "@/components/ui/theme-toggle";

export default function TermsAndConditions() {
  return (
    <div className="min-h-screen dark:bg-[#090D16] bg-[#faf8f5] dark:text-slate-200 text-[#1c1611] transition-colors duration-200">
      <header className="sticky top-0 z-50 dark:bg-[#090D16]/85 bg-[#faf8f5]/85 backdrop-blur-md border-b dark:border-slate-800 border-[#e8dece]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-tr from-amber-600 to-amber-500 flex items-center justify-center text-white shadow-md shadow-amber-500/20">
              <Sparkles className="w-4 h-4" />
            </div>
            <span className="font-bold text-base tracking-tight dark:text-white text-[#1c1611]">
              CreatorFlow <span className="text-amber-500">AI</span>
            </span>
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
        <h1 className="text-3xl font-bold dark:text-white text-[#1c1611] mb-2">
          Terms and Conditions
        </h1>
        <p className="text-xs dark:text-slate-500 text-[#8c6a47] mb-8">
          Effective Date: {new Date().toLocaleDateString()}
        </p>

        <div className="space-y-6 text-sm dark:text-slate-300 text-[#6b5744] leading-relaxed">
          <section className="p-6 rounded-2xl dark:bg-[#0F172A]/70 bg-white border dark:border-slate-800 border-[#e8dece] shadow-sm">
            <h2 className="text-base font-semibold dark:text-white text-[#1c1611] mb-2">
              1. Acceptance of Terms
            </h2>
            <p>
              By accessing or using CreatorFlow, you agree to be bound by these
              Terms and Conditions. If you disagree with any part of the terms,
              you do not have permission to access the service.
            </p>
          </section>

          <section className="p-6 rounded-2xl dark:bg-[#0F172A]/70 bg-white border dark:border-slate-800 border-[#e8dece] shadow-sm">
            <h2 className="text-base font-semibold dark:text-white text-[#1c1611] mb-2">
              2. Use License
            </h2>
            <p>
              Permission is granted to temporarily access the materials
              (information or software) on CreatorFlow's website for personal,
              non-commercial transitory viewing only.
            </p>
          </section>

          <section className="p-6 rounded-2xl dark:bg-[#0F172A]/70 bg-white border dark:border-slate-800 border-[#e8dece] shadow-sm">
            <h2 className="text-base font-semibold dark:text-white text-[#1c1611] mb-2">
              3. User Obligations
            </h2>
            <p>
              You agree to use the platform only for lawful purposes and in a
              way that does not infringe the rights of, restrict, or inhibit
              anyone else's use and enjoyment of the platform.
            </p>
          </section>

          <section className="p-6 rounded-2xl dark:bg-[#0F172A]/70 bg-white border dark:border-slate-800 border-[#e8dece] shadow-sm">
            <h2 className="text-base font-semibold dark:text-white text-[#1c1611] mb-2">
              4. Limitations
            </h2>
            <p>
              In no event shall CreatorFlow or its suppliers be liable for any
              damages (including, without limitation, damages for loss of data
              or profit, or due to business interruption) arising out of the use
              or inability to use the materials on CreatorFlow's website.
            </p>
          </section>

          <section className="p-6 rounded-2xl dark:bg-[#0F172A]/70 bg-white border dark:border-slate-800 border-[#e8dece] shadow-sm">
            <h2 className="text-base font-semibold dark:text-white text-[#1c1611] mb-2">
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

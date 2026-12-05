import Link from "next/link";
import { ArrowRight } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export default function NotFound() {
  return (
    <>
      <Navbar />
      <main id="main-content" className="mx-auto flex min-h-[65vh] max-w-6xl flex-col justify-center px-6 py-24">
        <p className="font-mono text-sm uppercase tracking-[0.18em] text-accent">404 / Not found</p>
        <h1 className="mt-5 max-w-2xl text-4xl font-semibold tracking-tight sm:text-6xl">
          This page took a wrong turn.
        </h1>
        <p className="mt-5 max-w-lg leading-relaxed text-muted">
          The page you are looking for does not exist or may have moved.
        </p>
        <Link
          href="/"
          className="mt-8 inline-flex w-fit items-center gap-2 rounded-md bg-ink px-5 py-3 text-sm font-medium text-bg transition-opacity hover:opacity-80"
        >
          Return home <ArrowRight size={16} aria-hidden="true" />
        </Link>
      </main>
      <Footer />
    </>
  );
}

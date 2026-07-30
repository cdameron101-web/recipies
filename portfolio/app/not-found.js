import Link from "next/link";
import Footer from "@/components/Footer";
import Header from "@/components/Header";

export default function NotFound() {
  return (
    <>
      <Header />
      <main
        id="main-content"
        className="flex min-h-[60vh] flex-col items-center justify-center px-6 pt-24 text-center"
      >
        <h1 className="text-6xl font-extrabold tracking-tight">404</h1>
        <p className="mt-4 text-lg text-muted">This page could not be found.</p>
        <Link
          href="/"
          className="mt-8 rounded-full bg-accent px-6 py-3 text-sm font-bold uppercase tracking-wider text-white transition-opacity hover:opacity-90 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
        >
          Back home
        </Link>
      </main>
      <Footer />
    </>
  );
}

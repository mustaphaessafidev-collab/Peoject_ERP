import Navbar from "../layout/Navbar";
import Footer from "../layout/Footer";

/**
 * Placeholder for sections not yet built (bookings, invoices, support).
 * Replace with real pages when ready.
 */
export default function ComingSoonPage({ title = "Page" }) {
  return (
    <>
      <Navbar />
      <main className="min-h-[50vh] bg-slate-50 px-4 py-12 md:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <h1 className="text-2xl font-bold text-slate-800 md:text-3xl">{title}</h1>
          <p className="mt-4 text-slate-600">
            This section is coming soon. Content will appear here when the feature is ready.
          </p>
        </div>
      </main>
      <Footer />
    </>
  );
}

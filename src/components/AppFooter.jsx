import { Compass } from "lucide-react";

export default function AppFooter() {
  return (
    <>
      {/* Footer */}
            <footer className="bg-emerald-950 text-emerald-200/80 border-t border-emerald-900 mt-16">
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs">
                <div className="flex items-center gap-2">
                  <Compass className="w-5 h-5 text-amber-400" />
                  <span className="font-bold text-white text-sm">
                    Discover Cambodia • រុករកកម្ពុជា
                  </span>
                </div>
                <p>
                  Connecting travelers & locals with the Kingdom of Wonder’s finest
                  destinations.
                </p>
              </div>
            </footer>
    </>
  );
}

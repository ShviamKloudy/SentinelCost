import { AzureCalculator } from "@/components/azure-calculator";

export default function Home() {
  return (
    <div className="min-h-screen bg-neutral-50">
      <header className="bg-white shadow-sm border-b border-neutral-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex items-center space-x-4">
            <div className="flex items-center space-x-3">
              <div className="w-8 h-8 bg-blue-500 rounded-sm flex items-center justify-center">
                <span className="text-white font-bold text-sm">M</span>
              </div>
              <div>
                <h1 className="text-2xl font-semibold text-neutral-900">Azure Sentinel</h1>
                <p className="text-neutral-600 text-sm">Pricing Calculator</p>
              </div>
            </div>
          </div>
        </div>
      </header>

      <main>
        <AzureCalculator />
      </main>
    </div>
  );
}

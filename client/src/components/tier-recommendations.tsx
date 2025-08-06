import { Card, CardContent } from "@/components/ui/card";
import { BarChart3, FileText, Database, CheckCircle2 } from "lucide-react";

export function TierRecommendations() {
  return (
    <section className="mb-8">
      <div className="mb-6">
        <h3 className="text-2xl font-semibold text-neutral-900 mb-2">Recommended Data Distribution</h3>
        <p className="text-neutral-600">Optimal log categorization for maximum cost efficiency</p>
      </div>

      <div className="grid lg:grid-cols-3 gap-6">
        {/* Analytics Tier */}
        <Card className="overflow-hidden" data-testid="card-analytics-tier">
          <div className="bg-azure-light border-l-4 border-l-blue-500 p-4">
            <div className="flex items-center justify-between">
              <h4 className="font-semibold azure-dark flex items-center">
                <BarChart3 className="mr-2 h-5 w-5" />
                Analytics Logs
              </h4>
              <span className="text-sm font-medium azure-dark">$5.17/GB</span>
            </div>
            <div className="mt-2">
              <div className="text-2xl font-bold azure-blue">8 GB/day</div>
              <div className="text-sm azure-dark">33% of total data</div>
            </div>
          </div>
          <CardContent className="p-4">
            <h5 className="font-medium text-neutral-800 mb-3">Best for:</h5>
            <ul className="space-y-2 text-sm text-neutral-600">
              <li className="flex items-start">
                <CheckCircle2 className="text-success mr-2 mt-0.5 h-4 w-4 flex-shrink-0" />
                Authentication & identity logs
              </li>
              <li className="flex items-start">
                <CheckCircle2 className="text-success mr-2 mt-0.5 h-4 w-4 flex-shrink-0" />
                Security events (Windows/Linux)
              </li>
              <li className="flex items-start">
                <CheckCircle2 className="text-success mr-2 mt-0.5 h-4 w-4 flex-shrink-0" />
                Endpoint detection (EDR/XDR)
              </li>
              <li className="flex items-start">
                <CheckCircle2 className="text-success mr-2 mt-0.5 h-4 w-4 flex-shrink-0" />
                Critical application logs
              </li>
              <li className="flex items-start">
                <CheckCircle2 className="text-success mr-2 mt-0.5 h-4 w-4 flex-shrink-0" />
                Azure AD sign-ins & audit
              </li>
            </ul>
            <div className="mt-4 p-3 bg-azure-light rounded-md">
              <div className="text-xs azure-dark font-medium">Features:</div>
              <div className="text-xs azure-dark mt-1">90-day retention • KQL queries • Real-time analytics</div>
            </div>
          </CardContent>
        </Card>

        {/* Basic Tier */}
        <Card className="overflow-hidden" data-testid="card-basic-tier">
          <div className="bg-orange-50 border-l-4 border-l-orange-500 p-4">
            <div className="flex items-center justify-between">
              <h4 className="font-semibold text-orange-800 flex items-center">
                <FileText className="mr-2 h-5 w-5" />
                Basic Logs
              </h4>
              <span className="text-sm font-medium text-orange-800">$1.22/GB</span>
            </div>
            <div className="mt-2">
              <div className="text-2xl font-bold text-warning">6 GB/day</div>
              <div className="text-sm text-orange-800">25% of total data</div>
            </div>
          </div>
          <CardContent className="p-4">
            <h5 className="font-medium text-neutral-800 mb-3">Best for:</h5>
            <ul className="space-y-2 text-sm text-neutral-600">
              <li className="flex items-start">
                <CheckCircle2 className="text-success mr-2 mt-0.5 h-4 w-4 flex-shrink-0" />
                Verbose system logs
              </li>
              <li className="flex items-start">
                <CheckCircle2 className="text-success mr-2 mt-0.5 h-4 w-4 flex-shrink-0" />
                Performance counters
              </li>
              <li className="flex items-start">
                <CheckCircle2 className="text-success mr-2 mt-0.5 h-4 w-4 flex-shrink-0" />
                Non-critical application logs
              </li>
              <li className="flex items-start">
                <CheckCircle2 className="text-success mr-2 mt-0.5 h-4 w-4 flex-shrink-0" />
                Backup and maintenance logs
              </li>
              <li className="flex items-start">
                <CheckCircle2 className="text-success mr-2 mt-0.5 h-4 w-4 flex-shrink-0" />
                Debug/trace logs
              </li>
            </ul>
            <div className="mt-4 p-3 bg-orange-50 rounded-md">
              <div className="text-xs text-orange-800 font-medium">Features:</div>
              <div className="text-xs text-orange-800 mt-1">8-day retention • Basic search • Archive option</div>
            </div>
          </CardContent>
        </Card>

        {/* Data Lake Tier */}
        <Card className="overflow-hidden" data-testid="card-datalake-tier">
          <div className="bg-purple-50 border-l-4 border-l-purple-600 p-4">
            <div className="flex items-center justify-between">
              <h4 className="font-semibold text-purple-800 flex items-center">
                <Database className="mr-2 h-5 w-5" />
                Data Lake
              </h4>
              <span className="text-sm font-medium text-purple-800">$0.16/GB</span>
            </div>
            <div className="mt-2">
              <div className="text-2xl font-bold text-purple-600">9.8 GB/day</div>
              <div className="text-sm text-purple-800">42% of total data</div>
            </div>
          </div>
          <CardContent className="p-4">
            <h5 className="font-medium text-neutral-800 mb-3">Best for:</h5>
            <ul className="space-y-2 text-sm text-neutral-600">
              <li className="flex items-start">
                <CheckCircle2 className="text-success mr-2 mt-0.5 h-4 w-4 flex-shrink-0" />
                Network firewall logs
              </li>
              <li className="flex items-start">
                <CheckCircle2 className="text-success mr-2 mt-0.5 h-4 w-4 flex-shrink-0" />
                Proxy/web gateway logs
              </li>
              <li className="flex items-start">
                <CheckCircle2 className="text-success mr-2 mt-0.5 h-4 w-4 flex-shrink-0" />
                DNS query logs
              </li>
              <li className="flex items-start">
                <CheckCircle2 className="text-success mr-2 mt-0.5 h-4 w-4 flex-shrink-0" />
                Network flow logs
              </li>
              <li className="flex items-start">
                <CheckCircle2 className="text-success mr-2 mt-0.5 h-4 w-4 flex-shrink-0" />
                Historical compliance data
              </li>
            </ul>
            <div className="mt-4 p-3 bg-purple-50 rounded-md">
              <div className="text-xs text-purple-800 font-medium">Features:</div>
              <div className="text-xs text-purple-800 mt-1">Long-term storage • Search on demand • Export capability</div>
            </div>
          </CardContent>
        </Card>
      </div>
    </section>
  );
}

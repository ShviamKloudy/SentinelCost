import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { TrendingUp, Layers, PiggyBank } from "lucide-react";

interface CostComparisonProps {
  singleTierCost: number;
  multiTierCost: number;
  savingsAmount: number;
  savingsPercentage: number;
  totalVolume: number;
  multiTierBreakdown: {
    analytics: { volume: number; cost: number };
    basic: { volume: number; cost: number };
    dataLake: { volume: number; cost: number };
  };
}

export function CostComparison({
  singleTierCost,
  multiTierCost,
  savingsAmount,
  savingsPercentage,
  totalVolume,
  multiTierBreakdown,
}: CostComparisonProps) {
  return (
    <div className="grid lg:grid-cols-2 gap-6 mb-8">
      {/* Single Tier Card */}
      <Card className="overflow-hidden" data-testid="card-single-tier">
        <div className="bg-gradient-to-r from-red-500 to-red-600 text-white p-6">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-xl font-semibold mb-2">Single Tier Approach</h3>
              <p className="text-red-100">All data in Analytics tier</p>
            </div>
            <Layers className="h-8 w-8 text-red-200" />
          </div>
        </div>
        <CardContent className="p-6">
          <div className="text-center mb-4">
            <div className="text-3xl font-bold text-error mb-1" data-testid="text-single-tier-cost">
              ${singleTierCost.toLocaleString()}
            </div>
            <div className="text-neutral-600 text-sm">per month</div>
          </div>
          <div className="space-y-3">
            <div className="flex justify-between items-center py-2 border-b border-neutral-100">
              <span className="text-neutral-600">Analytics Logs</span>
              <span className="font-medium" data-testid="text-single-tier-volume">
                {totalVolume} GB/day
              </span>
            </div>
            <div className="flex justify-between items-center py-2 border-b border-neutral-100">
              <span className="text-neutral-600">Rate (Southeast Asia)</span>
              <span className="font-medium">$5.17/GB</span>
            </div>
            <div className="flex justify-between items-center py-3 bg-neutral-50 rounded-md px-3 font-semibold">
              <span>Total Monthly Cost</span>
              <span className="text-error" data-testid="text-single-tier-total">
                ${singleTierCost.toLocaleString()}
              </span>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Multi Tier Card */}
      <Card className="overflow-hidden" data-testid="card-multi-tier">
        <div className="bg-gradient-to-r from-green-500 to-green-600 text-white p-6">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-xl font-semibold mb-2">Multi-Tier Optimized</h3>
              <p className="text-green-100">Smart distribution across tiers</p>
            </div>
            <TrendingUp className="h-8 w-8 text-green-200" />
          </div>
        </div>
        <CardContent className="p-6">
          <div className="text-center mb-4">
            <div className="text-3xl font-bold text-success mb-1" data-testid="text-multi-tier-cost">
              ${multiTierCost.toLocaleString()}
            </div>
            <div className="text-neutral-600 text-sm">per month</div>
            <Badge className="bg-success text-white mt-2" data-testid="badge-savings">
              <PiggyBank className="w-4 h-4 mr-1" />
              Save ${savingsAmount.toLocaleString()} ({savingsPercentage}%)
            </Badge>
          </div>
          <div className="space-y-2">
            <div className="flex justify-between items-center py-1 text-sm">
              <span className="text-neutral-600">Analytics</span>
              <span>
                <span data-testid="text-analytics-volume">{multiTierBreakdown.analytics.volume} GB/day</span> •{" "}
                <span className="font-medium azure-blue" data-testid="text-analytics-cost">
                  ${multiTierBreakdown.analytics.cost.toLocaleString()}
                </span>
              </span>
            </div>
            <div className="flex justify-between items-center py-1 text-sm">
              <span className="text-neutral-600">Basic</span>
              <span>
                <span data-testid="text-basic-volume">{multiTierBreakdown.basic.volume} GB/day</span> •{" "}
                <span className="font-medium text-warning" data-testid="text-basic-cost">
                  ${multiTierBreakdown.basic.cost.toLocaleString()}
                </span>
              </span>
            </div>
            <div className="flex justify-between items-center py-1 text-sm">
              <span className="text-neutral-600">Data Lake</span>
              <span>
                <span data-testid="text-datalake-volume">{multiTierBreakdown.dataLake.volume} GB/day</span> •{" "}
                <span className="font-medium text-purple-600" data-testid="text-datalake-cost">
                  ${multiTierBreakdown.dataLake.cost.toLocaleString()}
                </span>
              </span>
            </div>
            <div className="flex justify-between items-center py-3 bg-neutral-50 rounded-md px-3 font-semibold mt-3">
              <span>Total Monthly Cost</span>
              <span className="text-success" data-testid="text-multi-tier-total">
                ${multiTierCost.toLocaleString()}
              </span>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

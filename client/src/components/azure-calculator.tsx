import { useState, useMemo } from "react";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent } from "@/components/ui/card";
import { CostComparison } from "./cost-comparison";
import { InteractiveCalculator } from "./interactive-calculator";
import { TierRecommendations } from "./tier-recommendations";
import { DetailedBreakdown } from "./detailed-breakdown";
import { PDFExport } from "./pdf-export";
import {
  calculateCosts,
  calculateSingleTierCost,
  calculateSavings,
  DataDistribution,
  REGION_PRICING,
} from "@/lib/pricing";

export function AzureCalculator() {
  const [region, setRegion] = useState("southeast-asia");
  const [totalDailyVolume, setTotalDailyVolume] = useState(23.8);
  const [distribution, setDistribution] = useState<DataDistribution>({
    analytics: 8.0,
    basic: 6.0,
    dataLake: 9.8,
  });

  // Recalculate total when distribution changes
  const actualTotal = useMemo(() => {
    return distribution.analytics + distribution.basic + distribution.dataLake;
  }, [distribution]);

  // Calculate costs
  const costs = useMemo(() => {
    return calculateCosts(distribution, region);
  }, [distribution, region]);

  const singleTierCost = useMemo(() => {
    return calculateSingleTierCost(actualTotal, region);
  }, [actualTotal, region]);

  const savings = useMemo(() => {
    return calculateSavings(costs.total.total, singleTierCost);
  }, [costs.total.total, singleTierCost]);

  // Multi-tier breakdown for display
  const multiTierBreakdown = {
    analytics: { volume: distribution.analytics, cost: costs.analytics.total },
    basic: { volume: distribution.basic, cost: costs.basic.total },
    dataLake: { volume: distribution.dataLake, cost: costs.dataLake.total },
  };

  const handleDistributionChange = (newDistribution: DataDistribution) => {
    setDistribution(newDistribution);
  };

  const handleTotalVolumeChange = (value: string) => {
    const numValue = parseFloat(value);
    if (!isNaN(numValue) && numValue > 0) {
      setTotalDailyVolume(numValue);
      // Proportionally adjust distribution to match new total
      const currentTotal = distribution.analytics + distribution.basic + distribution.dataLake;
      if (currentTotal > 0) {
        const scale = numValue / currentTotal;
        setDistribution({
          analytics: Math.round(distribution.analytics * scale * 10) / 10,
          basic: Math.round(distribution.basic * scale * 10) / 10,
          dataLake: Math.round(distribution.dataLake * scale * 10) / 10,
        });
      }
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Header */}
      <header className="relative text-center mb-8">
        <div className="absolute top-0 right-0">
          <img 
            src="https://raw.githubusercontent.com/ShviamKloudy/Images/main/Kloudynetlogo.png" 
            alt="Kloudynet Logo" 
            className="h-12 w-auto"
            data-testid="img-kloudynet-logo"
          />
        </div>
        <h1 className="text-3xl font-semibold text-neutral-900 mb-3">
          Azure Sentinel Pricing Calculator
        </h1>
        <p className="text-lg text-neutral-600 max-w-3xl mx-auto">
          Compare single-tier vs. multi-tier pricing strategies and find the optimal data distribution
          across Analytics, Basic, and Data Lake tiers for your organization.
        </p>
      </header>

      {/* Configuration */}
      <Card className="mb-8" data-testid="card-configuration">
        <CardContent className="p-6">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <div>
              <h3 className="text-lg font-semibold text-neutral-900 mb-1">Configuration</h3>
              <p className="text-neutral-600 text-sm">Select your Azure region and daily data volume</p>
            </div>
            <div className="flex flex-col sm:flex-row gap-4 sm:items-end">
              <div>
                <Label htmlFor="region-select" className="text-sm font-medium text-neutral-700 mb-1">
                  Region
                </Label>
                <Select value={region} onValueChange={setRegion} data-testid="select-region">
                  <SelectTrigger className="w-48">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="southeast-asia">Southeast Asia</SelectItem>
                    <SelectItem value="east-us">East US</SelectItem>
                    <SelectItem value="west-europe">West Europe</SelectItem>
                    <SelectItem value="australia-east">Australia East</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div>
                <Label htmlFor="daily-volume" className="text-sm font-medium text-neutral-700 mb-1">
                  Daily Volume (GB)
                </Label>
                <Input
                  id="daily-volume"
                  type="number"
                  value={totalDailyVolume}
                  onChange={(e) => handleTotalVolumeChange(e.target.value)}
                  step="0.1"
                  min="1"
                  max="1000"
                  className="w-32"
                  data-testid="input-daily-volume"
                />
              </div>
              <div>
                <PDFExport 
                  distribution={distribution}
                  costs={costs}
                  region={region}
                  totalVolume={actualTotal}
                />
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Cost Comparison */}
      <CostComparison
        singleTierCost={singleTierCost}
        multiTierCost={costs.total.total}
        savingsAmount={savings.amount}
        savingsPercentage={savings.percentage}
        totalVolume={actualTotal}
        multiTierBreakdown={multiTierBreakdown}
      />

      {/* Interactive Calculator */}
      <InteractiveCalculator
        distribution={distribution}
        onDistributionChange={handleDistributionChange}
        totalVolume={actualTotal}
        calculatedCost={costs.total.total}
        savingsPercentage={savings.percentage}
        savingsAmount={savings.amount}
      />

      {/* Tier Recommendations */}
      <TierRecommendations />

      {/* Detailed Breakdown */}
      <DetailedBreakdown costs={costs} distribution={distribution} />

      {/* Footer */}
      <footer className="text-center pt-8 border-t border-neutral-200">
        <div className="text-sm text-neutral-500 mb-2">
          Pricing based on {region} region. Actual costs may vary based on region, usage patterns, and Azure pricing updates.
        </div>
        <div className="text-xs text-neutral-400">
          For official pricing information, visit{" "}
          <a
            href="https://azure.microsoft.com/en-us/pricing/calculator/?service=azure-sentinel"
            className="azure-blue hover:underline"
            target="_blank"
            rel="noopener noreferrer"
          >
            Azure Pricing Calculator
          </a>
        </div>
      </footer>
    </div>
  );
}

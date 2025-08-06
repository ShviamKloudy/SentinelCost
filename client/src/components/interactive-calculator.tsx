import { Card, CardContent } from "@/components/ui/card";
import { Slider } from "@/components/ui/slider";
import { Sliders, BarChart3, FileText, Database } from "lucide-react";
import { DataDistribution } from "@/lib/pricing";

interface InteractiveCalculatorProps {
  distribution: DataDistribution;
  onDistributionChange: (distribution: DataDistribution) => void;
  totalVolume: number;
  calculatedCost: number;
  savingsPercentage: number;
  savingsAmount: number;
}

export function InteractiveCalculator({
  distribution,
  onDistributionChange,
  totalVolume,
  calculatedCost,
  savingsPercentage,
  savingsAmount,
}: InteractiveCalculatorProps) {
  const handleSliderChange = (field: keyof DataDistribution, value: number[]) => {
    const newDistribution = {
      ...distribution,
      [field]: value[0],
    };
    onDistributionChange(newDistribution);
  };

  return (
    <Card className="mb-8" data-testid="card-interactive-calculator">
      <CardContent className="p-6">
        <div className="mb-6">
          <h3 className="text-xl font-semibold text-neutral-900 mb-2 flex items-center">
            <Sliders className="azure-blue mr-2" />
            Interactive Distribution Calculator
          </h3>
          <p className="text-neutral-600">
            Adjust the sliders to optimize your data distribution and see real-time cost calculations
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-6">
          {/* Analytics Slider */}
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <label className="text-sm font-medium text-neutral-700 flex items-center">
                <BarChart3 className="azure-blue mr-2 h-4 w-4" />
                Analytics Logs
              </label>
              <span className="text-sm font-semibold azure-blue" data-testid="text-analytics-slider-value">
                {distribution.analytics.toFixed(1)} GB/day
              </span>
            </div>
            <Slider
              value={[distribution.analytics]}
              onValueChange={(value) => handleSliderChange("analytics", value)}
              min={2}
              max={20}
              step={0.5}
              className="w-full"
              data-testid="slider-analytics"
            />
            <div className="text-xs text-neutral-500 text-center">Critical security & identity logs</div>
          </div>

          {/* Basic Slider */}
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <label className="text-sm font-medium text-neutral-700 flex items-center">
                <FileText className="text-warning mr-2 h-4 w-4" />
                Basic Logs
              </label>
              <span className="text-sm font-semibold text-warning" data-testid="text-basic-slider-value">
                {distribution.basic.toFixed(1)} GB/day
              </span>
            </div>
            <Slider
              value={[distribution.basic]}
              onValueChange={(value) => handleSliderChange("basic", value)}
              min={1}
              max={15}
              step={0.5}
              className="w-full"
              data-testid="slider-basic"
            />
            <div className="text-xs text-neutral-500 text-center">System & application logs</div>
          </div>

          {/* Data Lake Slider */}
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <label className="text-sm font-medium text-neutral-700 flex items-center">
                <Database className="text-purple-600 mr-2 h-4 w-4" />
                Data Lake
              </label>
              <span className="text-sm font-semibold text-purple-600" data-testid="text-datalake-slider-value">
                {distribution.dataLake.toFixed(1)} GB/day
              </span>
            </div>
            <Slider
              value={[distribution.dataLake]}
              onValueChange={(value) => handleSliderChange("dataLake", value)}
              min={2}
              max={25}
              step={0.1}
              className="w-full"
              data-testid="slider-datalake"
            />
            <div className="text-xs text-neutral-500 text-center">Network & compliance logs</div>
          </div>
        </div>

        <div className="mt-6 pt-6 border-t border-neutral-200">
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 text-center">
            <div>
              <div className="text-sm text-neutral-600">Total Volume</div>
              <div className="text-lg font-semibold" data-testid="text-total-volume">
                {totalVolume.toFixed(1)} GB/day
              </div>
            </div>
            <div>
              <div className="text-sm text-neutral-600">Monthly Cost</div>
              <div className="text-lg font-semibold text-success" data-testid="text-calculated-cost">
                ${calculatedCost.toLocaleString()}
              </div>
            </div>
            <div>
              <div className="text-sm text-neutral-600">vs Single Tier</div>
              <div className="text-lg font-semibold text-success" data-testid="text-calculated-savings">
                -{savingsPercentage}%
              </div>
            </div>
            <div>
              <div className="text-sm text-neutral-600">Monthly Savings</div>
              <div className="text-lg font-semibold text-success" data-testid="text-calculated-savings-amount">
                ${savingsAmount.toLocaleString()}
              </div>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}

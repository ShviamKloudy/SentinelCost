import { Card, CardContent } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Calculator, BarChart3, FileText, Database } from "lucide-react";
import { TierCosts } from "@/lib/pricing";

interface DetailedBreakdownProps {
  costs: TierCosts;
  distribution: {
    analytics: number;
    basic: number;
    dataLake: number;
  };
}

export function DetailedBreakdown({ costs, distribution }: DetailedBreakdownProps) {
  return (
    <Card className="mb-8 overflow-hidden" data-testid="card-detailed-breakdown">
      <div className="p-6 border-b border-neutral-200">
        <h3 className="text-xl font-semibold text-neutral-900 mb-2 flex items-center">
          <Calculator className="azure-blue mr-2" />
          Detailed Cost Breakdown
        </h3>
        <p className="text-neutral-600">
          Complete pricing analysis with ingestion and retention costs (6-month retention)
        </p>
      </div>

      <div className="overflow-x-auto">
        <Table>
          <TableHeader className="bg-neutral-100">
            <TableRow>
              <TableHead className="font-semibold text-neutral-800">Tier</TableHead>
              <TableHead className="font-semibold text-neutral-800">Daily Volume</TableHead>
              <TableHead className="font-semibold text-neutral-800">Monthly Volume</TableHead>
              <TableHead className="font-semibold text-neutral-800">Ingestion Cost</TableHead>
              <TableHead className="font-semibold text-neutral-800">Retention Cost</TableHead>
              <TableHead className="font-semibold text-neutral-800">Total Cost</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            <TableRow className="hover:bg-neutral-50" data-testid="row-analytics">
              <TableCell>
                <div className="flex items-center">
                  <BarChart3 className="azure-blue mr-2 h-4 w-4" />
                  <span className="font-medium">Analytics Logs</span>
                </div>
              </TableCell>
              <TableCell data-testid="text-analytics-daily">{distribution.analytics} GB</TableCell>
              <TableCell data-testid="text-analytics-monthly">{(distribution.analytics * 30).toFixed(0)} GB</TableCell>
              <TableCell data-testid="text-analytics-ingestion">${costs.analytics.ingestion.toLocaleString()}</TableCell>
              <TableCell data-testid="text-analytics-retention">${costs.analytics.retention.toLocaleString()}</TableCell>
              <TableCell className="font-semibold azure-blue" data-testid="text-analytics-total">
                ${costs.analytics.total.toLocaleString()}
              </TableCell>
            </TableRow>
            <TableRow className="hover:bg-neutral-50" data-testid="row-basic">
              <TableCell>
                <div className="flex items-center">
                  <FileText className="text-warning mr-2 h-4 w-4" />
                  <span className="font-medium">Basic Logs</span>
                </div>
              </TableCell>
              <TableCell data-testid="text-basic-daily">{distribution.basic} GB</TableCell>
              <TableCell data-testid="text-basic-monthly">{(distribution.basic * 30).toFixed(0)} GB</TableCell>
              <TableCell data-testid="text-basic-ingestion">${costs.basic.ingestion.toLocaleString()}</TableCell>
              <TableCell data-testid="text-basic-retention">${costs.basic.retention.toLocaleString()}*</TableCell>
              <TableCell className="font-semibold text-warning" data-testid="text-basic-total">
                ${costs.basic.total.toLocaleString()}
              </TableCell>
            </TableRow>
            <TableRow className="hover:bg-neutral-50" data-testid="row-datalake">
              <TableCell>
                <div className="flex items-center">
                  <Database className="text-purple-600 mr-2 h-4 w-4" />
                  <span className="font-medium">Data Lake</span>
                </div>
              </TableCell>
              <TableCell data-testid="text-datalake-daily">{distribution.dataLake} GB</TableCell>
              <TableCell data-testid="text-datalake-monthly">{(distribution.dataLake * 30).toFixed(0)} GB</TableCell>
              <TableCell data-testid="text-datalake-ingestion">${costs.dataLake.ingestion.toLocaleString()}</TableCell>
              <TableCell data-testid="text-datalake-retention">${costs.dataLake.retention.toLocaleString()}**</TableCell>
              <TableCell className="font-semibold text-purple-600" data-testid="text-datalake-total">
                ${costs.dataLake.total.toLocaleString()}
              </TableCell>
            </TableRow>
            <TableRow className="bg-azure-light font-semibold" data-testid="row-total">
              <TableCell className="azure-dark">TOTAL</TableCell>
              <TableCell className="azure-dark" data-testid="text-total-daily">
                {(distribution.analytics + distribution.basic + distribution.dataLake).toFixed(1)} GB
              </TableCell>
              <TableCell className="azure-dark" data-testid="text-total-monthly">
                {((distribution.analytics + distribution.basic + distribution.dataLake) * 30).toFixed(0)} GB
              </TableCell>
              <TableCell className="azure-dark" data-testid="text-total-ingestion">
                ${costs.total.ingestion.toLocaleString()}
              </TableCell>
              <TableCell className="azure-dark" data-testid="text-total-retention">
                ${costs.total.retention.toLocaleString()}
              </TableCell>
              <TableCell className="azure-blue text-lg" data-testid="text-grand-total">
                ${costs.total.total.toLocaleString()}
              </TableCell>
            </TableRow>
          </TableBody>
        </Table>
      </div>

      <div className="p-4 bg-neutral-50 text-sm text-neutral-600 space-y-1">
        <p>
          <span className="text-warning">*</span> Basic Logs: First 30 days free retention, then standard rates apply
        </p>
        <p>
          <span className="text-purple-600">**</span> Data Lake: 30-day free retention during preview, then $0.067/GB/month storage
        </p>
      </div>
    </Card>
  );
}

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { FileDown, Loader2 } from "lucide-react";
import { DataDistribution, TierCosts, calculateSingleTierCost, calculateSavings } from "@/lib/pricing";

interface HTMLExportProps {
  distribution: DataDistribution;
  costs: TierCosts;
  region: string;
  totalVolume: number;
}

export function PDFExport({ distribution, costs, region, totalVolume }: HTMLExportProps) {
  const [isExporting, setIsExporting] = useState(false);

  const singleTierCost = calculateSingleTierCost(totalVolume, region);
  const savings = calculateSavings(costs.total.total, singleTierCost);

  const generateHTML = async () => {
    setIsExporting(true);
    
    try {
      // Create HTML content matching the attached format exactly
      const htmlContent = `
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Azure Sentinel Multi-Tier Pricing Calculator Report</title>
    <style>
        body {
            font-family: 'Segoe UI', -apple-system, BlinkMacSystemFont, system-ui, sans-serif;
            margin: 0;
            padding: 40px;
            background-color: white;
            color: #333;
            line-height: 1.4;
        }
        
        .container {
            max-width: 1200px;
            margin: 0 auto;
        }
        
        .header {
            position: relative;
            text-align: center;
            margin-bottom: 40px;
        }
        
        .header-logo {
            position: absolute;
            top: 0;
            right: 0;
            height: 60px;
            width: auto;
        }
        
        .header h1 {
            color: #0066cc;
            font-size: 28px;
            font-weight: bold;
            margin-bottom: 10px;
        }
        
        .header p {
            color: #666;
            font-size: 16px;
            margin: 0;
        }
        
        .comparison-cards {
            display: grid;
            grid-template-columns: 1fr 1fr;
            gap: 40px;
            margin-bottom: 40px;
        }
        
        .pricing-card {
            border: 1px solid #ddd;
            border-radius: 12px;
            overflow: hidden;
            box-shadow: 0 4px 8px rgba(0,0,0,0.1);
        }
        
        .card-header {
            padding: 20px;
            color: white;
            text-align: center;
            font-weight: bold;
        }
        
        .single-tier-header {
            background: linear-gradient(135deg, #dc3545, #b02a37);
        }
        
        .multi-tier-header {
            background: linear-gradient(135deg, #28a745, #20863a);
        }
        
        .card-body {
            padding: 25px;
            background: #f8f9fa;
        }
        
        .cost-highlight {
            font-size: 32px;
            font-weight: bold;
            text-align: center;
            margin: 15px 0;
        }
        
        .single-tier-cost {
            color: #dc3545;
        }
        
        .multi-tier-cost {
            color: #28a745;
        }
        
        .savings-badge {
            background: #28a745;
            color: white;
            padding: 8px 16px;
            border-radius: 20px;
            font-weight: bold;
            text-align: center;
            margin: 10px auto;
            display: block;
            width: fit-content;
        }
        
        .cost-item {
            display: flex;
            justify-content: space-between;
            margin-bottom: 8px;
            padding: 5px 0;
            border-bottom: 1px solid #e9ecef;
        }
        
        .cost-item:last-child {
            border-bottom: none;
            font-weight: bold;
            background-color: #fff;
            margin: 10px -10px -10px -10px;
            padding: 10px;
            border-radius: 4px;
        }
        
        .tier-recommendations {
            background-color: #e8f4fd;
            padding: 30px;
            border-radius: 12px;
            margin-bottom: 30px;
        }
        
        .tier-recommendations h2 {
            color: #0066cc;
            margin-bottom: 20px;
            font-size: 24px;
        }
        
        .tier-breakdown {
            display: grid;
            grid-template-columns: repeat(3, 1fr);
            gap: 20px;
            margin: 20px 0;
        }
        
        .tier-card {
            background: white;
            padding: 20px;
            border-radius: 8px;
            border-left: 4px solid;
        }
        
        .analytics-tier {
            border-left-color: #0066cc;
        }
        
        .basic-tier {
            border-left-color: #ffc107;
        }
        
        .data-lake-tier {
            border-left-color: #6f42c1;
        }
        
        .tier-card h3 {
            margin-top: 0;
            margin-bottom: 10px;
        }
        
        .tier-card ul {
            font-size: 14px;
            margin: 10px 0;
            padding-left: 20px;
        }
        
        .tier-card li {
            margin-bottom: 4px;
        }
        
        .cost-breakdown {
            background-color: #f8f9fa;
            padding: 30px;
            border-radius: 12px;
            margin-bottom: 30px;
        }
        
        .cost-breakdown h2 {
            margin-bottom: 20px;
            font-size: 24px;
        }
        
        table {
            width: 100%;
            border-collapse: collapse;
            margin: 20px 0;
            background: white;
            border-radius: 8px;
            overflow: hidden;
        }
        
        th {
            background-color: #0066cc;
            color: white;
            padding: 15px 12px;
            text-align: left;
            font-weight: bold;
        }
        
        td {
            padding: 12px;
            border-bottom: 1px solid #dee2e6;
        }
        
        tr:nth-child(even) {
            background-color: #f8f9fa;
        }
        
        tr:last-child {
            background-color: #e8f4fd;
            font-weight: bold;
        }
        
        .calculator-section {
            background-color: #f8f9fa;
            padding: 30px;
            border-radius: 12px;
            margin-bottom: 30px;
        }
        
        .calculator-section h2 {
            margin-bottom: 15px;
        }
        
        .slider-visualization {
            margin: 20px 0;
        }
        
        .slider-item {
            margin-bottom: 15px;
        }
        
        .slider-label {
            display: flex;
            justify-content: space-between;
            margin-bottom: 8px;
            font-weight: 500;
        }
        
        .progress-bar {
            width: 100%;
            height: 8px;
            background: #e0e0e0;
            border-radius: 4px;
            overflow: hidden;
        }
        
        .progress-fill {
            height: 100%;
            border-radius: 4px;
        }
        
        .analytics-progress {
            background: #0066cc;
        }
        
        .basic-progress {
            background: #ffc107;
        }
        
        .datalake-progress {
            background: #6f42c1;
        }
        
        .summary-box {
            text-align: center;
            background: #e8f4fd;
            padding: 20px;
            border-radius: 8px;
            font-weight: bold;
            color: #0066cc;
            margin-top: 20px;
        }
        
        .classification-guide {
            background-color: #fff3cd;
            padding: 30px;
            border-radius: 12px;
            margin-bottom: 30px;
            border-left: 4px solid #ffc107;
        }
        
        .classification-guide h2 {
            color: #856404;
            margin-bottom: 15px;
        }
        
        .classification-guide p {
            color: #856404;
            margin-bottom: 20px;
        }
        
        .classification-grid {
            display: grid;
            grid-template-columns: repeat(3, 1fr);
            gap: 20px;
        }
        
        .classification-item h4 {
            margin-bottom: 10px;
        }
        
        .classification-item ul {
            font-size: 14px;
            margin: 0;
            padding-left: 15px;
        }
        
        .benefits-section {
            background-color: #e8f4fd;
            padding: 30px;
            border-radius: 12px;
            margin-bottom: 30px;
        }
        
        .benefits-section h2 {
            color: #0066cc;
            margin-bottom: 15px;
        }
        
        .benefits-section ul {
            font-size: 16px;
            line-height: 1.6;
        }
        
        .considerations-section {
            background-color: #fff3cd;
            padding: 30px;
            border-radius: 12px;
            margin-bottom: 30px;
            border-left: 4px solid #dc3545;
        }
        
        .considerations-section h2 {
            color: #721c24;
            margin-bottom: 15px;
        }
        
        .considerations-section ul {
            color: #721c24;
            font-size: 16px;
            line-height: 1.6;
        }
        
        .roadmap-section {
            background-color: #d4edda;
            padding: 30px;
            border-radius: 12px;
            margin-bottom: 30px;
            border-left: 4px solid #28a745;
        }
        
        .roadmap-section h2 {
            color: #155724;
            margin-bottom: 20px;
        }
        
        .roadmap-phase {
            margin-bottom: 20px;
        }
        
        .roadmap-phase h3 {
            color: #155724;
            font-size: 16px;
            margin-bottom: 10px;
        }
        
        .roadmap-phase ul {
            color: #155724;
            font-size: 14px;
        }
        
        .disclaimer {
            margin-top: 40px;
            font-size: 12px;
            color: #666;
            border-top: 1px solid #eee;
            padding-top: 20px;
        }
        
        @media print {
            body {
                padding: 20px;
            }
            .comparison-cards {
                break-inside: avoid;
            }
            .tier-recommendations {
                break-inside: avoid;
            }
            .cost-breakdown {
                break-inside: avoid;
            }
        }
    </style>
</head>
<body>
    <div class="container">
        <div class="header">
            <img src="https://raw.githubusercontent.com/ShviamKloudy/Images/main/Kloudynetlogo.png" alt="Kloudynet Logo" class="header-logo" />
            <h1>Azure Sentinel Multi-Tier Pricing Calculator</h1>
            <p>Optimize costs by splitting ${totalVolume} GB daily ingestion across different log tiers (${region.replace('-', ' ').replace(/\b\w/g, l => l.toUpperCase())} region)</p>
        </div>

        <div class="comparison-cards">
            <div class="pricing-card">
                <div class="card-header single-tier-header">
                    <h2>Single Tier (Analytics Only)</h2>
                    <p>All logs in Analytics tier</p>
                </div>
                <div class="card-body">
                    <div class="cost-highlight single-tier-cost">$${singleTierCost.toLocaleString()}/month</div>
                    <div class="cost-item">
                        <span>Analytics Logs (${totalVolume} GB/day)</span>
                        <span>$${singleTierCost.toLocaleString()}</span>
                    </div>
                    <div class="cost-item">
                        <span><strong>Total Monthly</strong></span>
                        <span><strong>$${singleTierCost.toLocaleString()}</strong></span>
                    </div>
                </div>
            </div>

            <div class="pricing-card">
                <div class="card-header multi-tier-header">
                    <h2>Optimized Multi-Tier</h2>
                    <p>Smart distribution across tiers</p>
                </div>
                <div class="card-body">
                    <div class="cost-highlight multi-tier-cost">$${costs.total.total.toLocaleString()}/month</div>
                    <div class="savings-badge">💰 Save $${savings.amount.toLocaleString()}/month (${savings.percentage}%)</div>
                    <div class="cost-item">
                        <span>Analytics: ${distribution.analytics} GB/day</span>
                        <span>$${costs.analytics.total.toLocaleString()}</span>
                    </div>
                    <div class="cost-item">
                        <span>Basic: ${distribution.basic} GB/day</span>
                        <span>$${costs.basic.total.toLocaleString()}</span>
                    </div>
                    <div class="cost-item">
                        <span>Data Lake: ${distribution.dataLake} GB/day</span>
                        <span>$${costs.dataLake.total.toLocaleString()}</span>
                    </div>
                    <div class="cost-item">
                        <span><strong>Total Monthly</strong></span>
                        <span><strong>$${costs.total.total.toLocaleString()}</strong></span>
                    </div>
                </div>
            </div>
        </div>

        <div class="tier-recommendations">
            <h2>🎯 Recommended Data Distribution Strategy</h2>
            <div class="tier-breakdown">
                <div class="tier-card analytics-tier">
                    <h3 style="color: #0066cc;">📊 Analytics Logs (${distribution.analytics} GB/day)</h3>
                    <p><strong>${Math.round((distribution.analytics/totalVolume)*100)}% of total data</strong></p>
                    <p><strong>Rate:</strong> $5.17/GB (${region.replace('-', ' ').replace(/\b\w/g, l => l.toUpperCase())})</p>
                    <ul>
                        <li>Authentication & identity logs</li>
                        <li>Security events from Windows/Linux</li>
                        <li>Endpoint detection (EDR/XDR)</li>
                        <li>Critical application logs</li>
                        <li>Azure AD sign-ins & audit</li>
                    </ul>
                </div>

                <div class="tier-card basic-tier">
                    <h3 style="color: #ffc107;">📋 Basic Logs (${distribution.basic} GB/day)</h3>
                    <p><strong>${Math.round((distribution.basic/totalVolume)*100)}% of total data</strong></p>
                    <p><strong>Rate:</strong> $1.22/GB (${region.replace('-', ' ').replace(/\b\w/g, l => l.toUpperCase())})</p>
                    <ul>
                        <li>Verbose system logs</li>
                        <li>Performance counters</li>
                        <li>Non-critical application logs</li>
                        <li>Backup and maintenance logs</li>
                        <li>Debug/trace logs</li>
                    </ul>
                </div>

                <div class="tier-card data-lake-tier">
                    <h3 style="color: #6f42c1;">🏊 Data Lake (${distribution.dataLake} GB/day)</h3>
                    <p><strong>${Math.round((distribution.dataLake/totalVolume)*100)}% of total data</strong></p>
                    <p><strong>Rate:</strong> $0.16/GB (${region.replace('-', ' ').replace(/\b\w/g, l => l.toUpperCase())})</p>
                    <ul>
                        <li>Network firewall logs</li>
                        <li>Proxy/web gateway logs</li>
                        <li>DNS query logs</li>
                        <li>Network flow logs</li>
                        <li>Historical compliance data</li>
                    </ul>
                </div>
            </div>
        </div>

        <div class="cost-breakdown">
            <h2>💰 Detailed Cost Breakdown (6-month retention)</h2>
            
            <table>
                <thead>
                    <tr>
                        <th>Tier</th>
                        <th>Daily Volume</th>
                        <th>Monthly Volume</th>
                        <th>Ingestion Cost</th>
                        <th>Retention Cost</th>
                        <th>Total Cost</th>
                    </tr>
                </thead>
                <tbody>
                    <tr>
                        <td><strong>Analytics Logs</strong></td>
                        <td>${distribution.analytics} GB</td>
                        <td>${(distribution.analytics * 30).toFixed(0)} GB</td>
                        <td>$${costs.analytics.ingestion.toLocaleString()}</td>
                        <td>$${costs.analytics.retention.toLocaleString()}</td>
                        <td>$${costs.analytics.total.toLocaleString()}</td>
                    </tr>
                    <tr>
                        <td><strong>Basic Logs</strong></td>
                        <td>${distribution.basic} GB</td>
                        <td>${(distribution.basic * 30).toFixed(0)} GB</td>
                        <td>$${costs.basic.ingestion.toLocaleString()}</td>
                        <td>$${costs.basic.retention.toLocaleString()}*</td>
                        <td>$${costs.basic.total.toLocaleString()}</td>
                    </tr>
                    <tr>
                        <td><strong>Data Lake</strong></td>
                        <td>${distribution.dataLake} GB</td>
                        <td>${(distribution.dataLake * 30).toFixed(0)} GB</td>
                        <td>$${costs.dataLake.ingestion.toLocaleString()}</td>
                        <td>$${costs.dataLake.retention.toLocaleString()}**</td>
                        <td>$${costs.dataLake.total.toLocaleString()}</td>
                    </tr>
                    <tr>
                        <td><strong>TOTAL</strong></td>
                        <td><strong>${totalVolume} GB</strong></td>
                        <td><strong>${(totalVolume * 30).toFixed(0)} GB</strong></td>
                        <td><strong>$${costs.total.ingestion.toLocaleString()}</strong></td>
                        <td><strong>$${costs.total.retention.toLocaleString()}</strong></td>
                        <td><strong>$${costs.total.total.toLocaleString()}</strong></td>
                    </tr>
                </tbody>
            </table>
            
            <p><small>*Basic Logs: 30-day free retention, then standard rates apply</small></p>
            <p><small>**Data Lake: 30-day free retention during preview, then $0.067/GB/month storage</small></p>
        </div>

        <div class="calculator-section">
            <h2>🎛️ Interactive Distribution Calculator</h2>
            <p>Adjust the sliders to see how different distributions affect costs:</p>
            
            <div class="slider-visualization">
                <div class="slider-item">
                    <div class="slider-label">
                        <span>Analytics Logs: <strong>${distribution.analytics} GB/day</strong></span>
                    </div>
                    <div class="progress-bar">
                        <div class="progress-fill analytics-progress" style="width: ${(distribution.analytics/25)*100}%"></div>
                    </div>
                </div>
                
                <div class="slider-item">
                    <div class="slider-label">
                        <span>Basic Logs: <strong>${distribution.basic} GB/day</strong></span>
                    </div>
                    <div class="progress-bar">
                        <div class="progress-fill basic-progress" style="width: ${(distribution.basic/15)*100}%"></div>
                    </div>
                </div>
                
                <div class="slider-item">
                    <div class="slider-label">
                        <span>Data Lake: <strong>${distribution.dataLake} GB/day</strong></span>
                    </div>
                    <div class="progress-bar">
                        <div class="progress-fill datalake-progress" style="width: ${(distribution.dataLake/25)*100}%"></div>
                    </div>
                </div>
            </div>
            
            <div class="summary-box">
                Total Daily: ${totalVolume} GB | Monthly Cost: $${costs.total.total.toLocaleString()} | Annual Savings: $${(savings.amount * 12).toLocaleString()}
            </div>
        </div>

        <div class="classification-guide">
            <h2>📋 Log Classification Guide</h2>
            <p>Based on your IT infrastructure, here's how to classify your current log sources:</p>
            
            <div class="classification-grid">
                <div class="classification-item">
                    <h4 style="color: #0066cc;">Analytics Logs:</h4>
                    <ul>
                        <li>Windows Security Events</li>
                        <li>Linux Authentication Logs</li>
                        <li>Network Firewall (alerts only)</li>
                        <li>Critical Application Errors</li>
                    </ul>
                </div>
                <div class="classification-item">
                    <h4 style="color: #ffc107;">Basic Logs:</h4>
                    <ul>
                        <li>Windows System Events</li>
                        <li>Linux System Logs</li>
                        <li>Performance Counters</li>
                        <li>Application Debug Logs</li>
                    </ul>
                </div>
                <div class="classification-item">
                    <h4 style="color: #6f42c1;">Data Lake:</h4>
                    <ul>
                        <li>Network Flow Logs</li>
                        <li>Firewall Connection Logs</li>
                        <li>Proxy Access Logs</li>
                        <li>DNS Query Logs</li>
                    </ul>
                </div>
            </div>
        </div>

        <div class="benefits-section">
            <h2>🎯 Key Benefits of Multi-Tier Approach:</h2>
            <ul>
                <li><strong>${savings.percentage}% cost reduction:</strong> From $${singleTierCost.toLocaleString()} to $${costs.total.total.toLocaleString()}/month</li>
                <li><strong>$${(savings.amount * 12).toLocaleString()} annual savings</strong> compared to single-tier approach</li>
                <li><strong>Maintain security coverage:</strong> Critical logs still in Analytics tier for real-time detection</li>
                <li><strong>Compliance friendly:</strong> All data retained as required, just at appropriate cost points</li>
                <li><strong>Scalable:</strong> Easy to adjust distribution as needs change</li>
            </ul>
        </div>

        <div class="considerations-section">
            <h2>⚠️ Implementation Considerations:</h2>
            <ul>
                <li><strong>Basic Logs limitations:</strong> 8-day interactive retention, limited query capabilities, no real-time alerts</li>
                <li><strong>Data Lake (Preview):</strong> Currently in preview, pricing may change at GA</li>
                <li><strong>Migration effort:</strong> Requires reconfiguring data collection rules and connectors</li>
                <li><strong>Query complexity:</strong> Cross-tier queries may require different approaches</li>
                <li><strong>Monitoring:</strong> Need to monitor which tier each log type is going to</li>
            </ul>
        </div>

        <div class="roadmap-section">
            <h2>🚀 Implementation Roadmap</h2>
            
            <div class="roadmap-phase">
                <h3>Phase 1: Planning (Week 1-2)</h3>
                <ul>
                    <li>Audit current log sources and classify by security value</li>
                    <li>Set up test workspace to validate tier assignments</li>
                    <li>Update data collection rules and connector configurations</li>
                </ul>
            </div>
            
            <div class="roadmap-phase">
                <h3>Phase 2: Migration (Week 3-4)</h3>
                <ul>
                    <li>Migrate high-volume, low-value logs to Data Lake tier</li>
                    <li>Move verbose system logs to Basic Logs tier</li>
                    <li>Keep security-critical logs in Analytics tier</li>
                </ul>
            </div>
            
            <div class="roadmap-phase">
                <h3>Phase 3: Optimization (Month 2+)</h3>
                <ul>
                    <li>Monitor costs and adjust distribution as needed</li>
                    <li>Fine-tune retention policies per tier</li>
                    <li>Develop cross-tier query strategies for investigations</li>
                </ul>
            </div>
        </div>

        <div class="disclaimer">
            <p><strong>Disclaimer:</strong> Pricing based on current Azure Sentinel rates for ${region.replace('-', ' ').replace(/\b\w/g, l => l.toUpperCase())} region as of ${new Date().getFullYear()}. Data Lake pricing is preview rates and subject to change. This calculator provides estimates for planning purposes. Always validate with official Azure pricing calculator and consider your specific compliance and operational requirements.</p>
        </div>
    </div>
</body>
</html>
      `;

      // Create and download HTML file
      const blob = new Blob([htmlContent], { type: 'text/html;charset=utf-8' });
      const url = URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      const timestamp = new Date().toISOString().split('T')[0];
      link.download = `Azure-Sentinel-Pricing-Analysis-${timestamp}.html`;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      URL.revokeObjectURL(url);
      
    } catch (error) {
      console.error('Error generating PDF:', error);
    } finally {
      setIsExporting(false);
    }
  };

  return (
    <Button 
      onClick={generateHTML} 
      disabled={isExporting}
      className="bg-azure-blue hover:bg-azure-dark text-white"
      data-testid="button-export-html"
    >
      {isExporting ? (
        <>
          <Loader2 className="mr-2 h-4 w-4 animate-spin" />
          Generating HTML...
        </>
      ) : (
        <>
          <FileDown className="mr-2 h-4 w-4" />
          Export HTML Report
        </>
      )}
    </Button>
  );
}
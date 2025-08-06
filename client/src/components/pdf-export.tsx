import { useState } from "react";
import { Button } from "@/components/ui/button";
import { FileDown, Loader2 } from "lucide-react";
import { DataDistribution, TierCosts, calculateSingleTierCost, calculateSavings } from "@/lib/pricing";
import jsPDF from "jspdf";
import html2canvas from "html2canvas";

interface PDFExportProps {
  distribution: DataDistribution;
  costs: TierCosts;
  region: string;
  totalVolume: number;
}

export function PDFExport({ distribution, costs, region, totalVolume }: PDFExportProps) {
  const [isExporting, setIsExporting] = useState(false);

  const singleTierCost = calculateSingleTierCost(totalVolume, region);
  const savings = calculateSavings(costs.total.total, singleTierCost);

  const generatePDF = async () => {
    setIsExporting(true);
    
    try {
      // Create a temporary container with the PDF content
      const tempDiv = document.createElement('div');
      tempDiv.style.position = 'absolute';
      tempDiv.style.left = '-9999px';
      tempDiv.style.width = '794px'; // A4 width in pixels at 96 DPI
      tempDiv.style.backgroundColor = 'white';
      tempDiv.style.padding = '40px';
      tempDiv.style.fontFamily = 'Arial, sans-serif';
      
      // Create the PDF content matching the attached format
      tempDiv.innerHTML = `
        <div style="text-align: center; margin-bottom: 30px;">
          <h1 style="color: #0066cc; font-size: 24px; font-weight: bold; margin-bottom: 10px;">
            Azure Sentinel Multi-Tier Pricing Calculator
          </h1>
          <p style="color: #666; font-size: 14px;">
            Optimize costs by splitting ${totalVolume} GB daily ingestion across different log tiers (${region.replace('-', ' ').replace(/\b\w/g, l => l.toUpperCase())} region)
          </p>
        </div>

        <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 30px; margin-bottom: 30px;">
          <!-- Single Tier Card -->
          <div style="border: 1px solid #ddd; border-radius: 8px; overflow: hidden;">
            <div style="background: linear-gradient(135deg, #dc3545, #b02a37); color: white; padding: 20px; text-align: center;">
              <h3 style="font-size: 18px; font-weight: bold; margin: 0 0 5px 0;">Single Tier (Analytics Only)</h3>
              <p style="margin: 0; color: rgba(255,255,255,0.8);">All logs in Analytics tier</p>
            </div>
            <div style="padding: 20px;">
              <div style="text-align: center; font-size: 28px; font-weight: bold; color: #dc3545; margin-bottom: 15px;">
                $${singleTierCost.toLocaleString()}/month
              </div>
              <div style="border-bottom: 1px solid #eee; padding: 8px 0; display: flex; justify-content: space-between;">
                <span>Analytics Logs (${totalVolume} GB/day)</span>
                <span style="font-weight: 500;">$${singleTierCost.toLocaleString()}</span>
              </div>
              <div style="background: #f8f9fa; padding: 10px; border-radius: 4px; margin-top: 10px; display: flex; justify-content: space-between; font-weight: bold;">
                <span>Total Monthly</span>
                <span style="color: #dc3545;">$${singleTierCost.toLocaleString()}</span>
              </div>
            </div>
          </div>

          <!-- Multi Tier Card -->
          <div style="border: 1px solid #ddd; border-radius: 8px; overflow: hidden;">
            <div style="background: linear-gradient(135deg, #28a745, #20863a); color: white; padding: 20px; text-align: center;">
              <h3 style="font-size: 18px; font-weight: bold; margin: 0 0 5px 0;">Optimized Multi-Tier</h3>
              <p style="margin: 0; color: rgba(255,255,255,0.8);">Smart distribution across tiers</p>
            </div>
            <div style="padding: 20px;">
              <div style="text-align: center; font-size: 28px; font-weight: bold; color: #28a745; margin-bottom: 10px;">
                $${costs.total.total.toLocaleString()}/month
              </div>
              <div style="text-align: center; background: #28a745; color: white; padding: 8px 16px; border-radius: 20px; font-weight: bold; margin-bottom: 15px;">
                💰 Save $${savings.amount.toLocaleString()}/month (${savings.percentage}%)
              </div>
              <div style="font-size: 12px; margin-bottom: 8px; display: flex; justify-content: space-between;">
                <span>Analytics: ${distribution.analytics} GB/day</span>
                <span style="color: #0066cc; font-weight: 500;">$${costs.analytics.total.toLocaleString()}</span>
              </div>
              <div style="font-size: 12px; margin-bottom: 8px; display: flex; justify-content: space-between;">
                <span>Basic: ${distribution.basic} GB/day</span>
                <span style="color: #ffc107; font-weight: 500;">$${costs.basic.total.toLocaleString()}</span>
              </div>
              <div style="font-size: 12px; margin-bottom: 15px; display: flex; justify-content: space-between;">
                <span>Data Lake: ${distribution.dataLake} GB/day</span>
                <span style="color: #6f42c1; font-weight: 500;">$${costs.dataLake.total.toLocaleString()}</span>
              </div>
              <div style="background: #f8f9fa; padding: 10px; border-radius: 4px; display: flex; justify-content: space-between; font-weight: bold;">
                <span>Total Monthly</span>
                <span style="color: #28a745;">$${costs.total.total.toLocaleString()}</span>
              </div>
            </div>
          </div>
        </div>

        <div style="background: #e8f4fd; padding: 25px; border-radius: 8px; margin-bottom: 30px;">
          <h3 style="color: #0066cc; margin-bottom: 20px;">🎯 Recommended Data Distribution Strategy</h3>
          <div style="display: grid; grid-template-columns: repeat(3, 1fr); gap: 20px;">
            <div style="background: white; padding: 15px; border-radius: 8px; border-left: 4px solid #0066cc;">
              <h4 style="color: #0066cc; margin-bottom: 10px; font-size: 14px;">📊 Analytics Logs (${distribution.analytics} GB/day)</h4>
              <p style="margin: 5px 0; font-size: 12px;"><strong>${Math.round((distribution.analytics/totalVolume)*100)}% of total data</strong></p>
              <p style="margin: 5px 0; font-size: 12px;"><strong>Rate:</strong> $5.17/GB (${region.replace('-', ' ').replace(/\b\w/g, l => l.toUpperCase())})</p>
              <ul style="font-size: 11px; margin: 10px 0; padding-left: 15px;">
                <li>Authentication & identity logs</li>
                <li>Security events from Windows/Linux</li>
                <li>Endpoint detection (EDR/XDR)</li>
                <li>Critical application logs</li>
                <li>Azure AD sign-ins & audit</li>
              </ul>
            </div>
            <div style="background: white; padding: 15px; border-radius: 8px; border-left: 4px solid #ffc107;">
              <h4 style="color: #ffc107; margin-bottom: 10px; font-size: 14px;">📋 Basic Logs (${distribution.basic} GB/day)</h4>
              <p style="margin: 5px 0; font-size: 12px;"><strong>${Math.round((distribution.basic/totalVolume)*100)}% of total data</strong></p>
              <p style="margin: 5px 0; font-size: 12px;"><strong>Rate:</strong> $1.22/GB (${region.replace('-', ' ').replace(/\b\w/g, l => l.toUpperCase())})</p>
              <ul style="font-size: 11px; margin: 10px 0; padding-left: 15px;">
                <li>Verbose system logs</li>
                <li>Performance counters</li>
                <li>Non-critical application logs</li>
                <li>Backup and maintenance logs</li>
                <li>Debug/trace logs</li>
              </ul>
            </div>
            <div style="background: white; padding: 15px; border-radius: 8px; border-left: 4px solid #6f42c1;">
              <h4 style="color: #6f42c1; margin-bottom: 10px; font-size: 14px;">🏊 Data Lake (${distribution.dataLake} GB/day)</h4>
              <p style="margin: 5px 0; font-size: 12px;"><strong>${Math.round((distribution.dataLake/totalVolume)*100)}% of total data</strong></p>
              <p style="margin: 5px 0; font-size: 12px;"><strong>Rate:</strong> $0.16/GB (${region.replace('-', ' ').replace(/\b\w/g, l => l.toUpperCase())})</p>
              <ul style="font-size: 11px; margin: 10px 0; padding-left: 15px;">
                <li>Network firewall logs</li>
                <li>Proxy/web gateway logs</li>
                <li>DNS query logs</li>
                <li>Network flow logs</li>
                <li>Historical compliance data</li>
              </ul>
            </div>
          </div>
        </div>

        <div style="background: #f8f9fa; padding: 25px; border-radius: 8px; margin-bottom: 30px;">
          <h3 style="margin-bottom: 20px;">💰 Detailed Cost Breakdown (6-month retention)</h3>
          <table style="width: 100%; border-collapse: collapse;">
            <thead>
              <tr style="background: #0066cc; color: white;">
                <th style="padding: 10px; text-align: left; font-size: 12px;">Tier</th>
                <th style="padding: 10px; text-align: left; font-size: 12px;">Daily Volume</th>
                <th style="padding: 10px; text-align: left; font-size: 12px;">Monthly Volume</th>
                <th style="padding: 10px; text-align: left; font-size: 12px;">Ingestion Cost</th>
                <th style="padding: 10px; text-align: left; font-size: 12px;">Retention Cost</th>
                <th style="padding: 10px; text-align: left; font-size: 12px;">Total Cost</th>
              </tr>
            </thead>
            <tbody>
              <tr style="background: white;">
                <td style="padding: 8px; border-bottom: 1px solid #dee2e6; font-weight: bold;">Analytics Logs</td>
                <td style="padding: 8px; border-bottom: 1px solid #dee2e6;">${distribution.analytics} GB</td>
                <td style="padding: 8px; border-bottom: 1px solid #dee2e6;">${(distribution.analytics * 30).toFixed(0)} GB</td>
                <td style="padding: 8px; border-bottom: 1px solid #dee2e6;">$${costs.analytics.ingestion.toLocaleString()}</td>
                <td style="padding: 8px; border-bottom: 1px solid #dee2e6;">$${costs.analytics.retention.toLocaleString()}</td>
                <td style="padding: 8px; border-bottom: 1px solid #dee2e6; font-weight: bold;">$${costs.analytics.total.toLocaleString()}</td>
              </tr>
              <tr style="background: #f8f9fa;">
                <td style="padding: 8px; border-bottom: 1px solid #dee2e6; font-weight: bold;">Basic Logs</td>
                <td style="padding: 8px; border-bottom: 1px solid #dee2e6;">${distribution.basic} GB</td>
                <td style="padding: 8px; border-bottom: 1px solid #dee2e6;">${(distribution.basic * 30).toFixed(0)} GB</td>
                <td style="padding: 8px; border-bottom: 1px solid #dee2e6;">$${costs.basic.ingestion.toLocaleString()}</td>
                <td style="padding: 8px; border-bottom: 1px solid #dee2e6;">$${costs.basic.retention.toLocaleString()}*</td>
                <td style="padding: 8px; border-bottom: 1px solid #dee2e6; font-weight: bold;">$${costs.basic.total.toLocaleString()}</td>
              </tr>
              <tr style="background: white;">
                <td style="padding: 8px; border-bottom: 1px solid #dee2e6; font-weight: bold;">Data Lake</td>
                <td style="padding: 8px; border-bottom: 1px solid #dee2e6;">${distribution.dataLake} GB</td>
                <td style="padding: 8px; border-bottom: 1px solid #dee2e6;">${(distribution.dataLake * 30).toFixed(0)} GB</td>
                <td style="padding: 8px; border-bottom: 1px solid #dee2e6;">$${costs.dataLake.ingestion.toLocaleString()}</td>
                <td style="padding: 8px; border-bottom: 1px solid #dee2e6;">$${costs.dataLake.retention.toLocaleString()}**</td>
                <td style="padding: 8px; border-bottom: 1px solid #dee2e6; font-weight: bold;">$${costs.dataLake.total.toLocaleString()}</td>
              </tr>
              <tr style="background: #e8f4fd; font-weight: bold;">
                <td style="padding: 10px; color: #0066cc;">TOTAL</td>
                <td style="padding: 10px; color: #0066cc;">${totalVolume} GB</td>
                <td style="padding: 10px; color: #0066cc;">${(totalVolume * 30).toFixed(0)} GB</td>
                <td style="padding: 10px; color: #0066cc;">$${costs.total.ingestion.toLocaleString()}</td>
                <td style="padding: 10px; color: #0066cc;">$${costs.total.retention.toLocaleString()}</td>
                <td style="padding: 10px; color: #0066cc; font-size: 16px;">$${costs.total.total.toLocaleString()}</td>
              </tr>
            </tbody>
          </table>
          <div style="margin-top: 15px; font-size: 11px; color: #666;">
            <p>*Basic Logs: 30-day free retention, then standard rates apply</p>
            <p>**Data Lake: 30-day free retention during preview, then $0.067/GB/month storage</p>
          </div>
        </div>

        <div style="background: #e8f4fd; padding: 25px; border-radius: 8px; margin-bottom: 30px;">
          <h3 style="color: #0066cc; margin-bottom: 15px;">🎯 Key Benefits of Multi-Tier Approach:</h3>
          <ul style="font-size: 14px; line-height: 1.6;">
            <li><strong>${savings.percentage}% cost reduction:</strong> From $${singleTierCost.toLocaleString()} to $${costs.total.total.toLocaleString()}/month</li>
            <li><strong>$${(savings.amount * 12).toLocaleString()} annual savings</strong> compared to single-tier approach</li>
            <li><strong>Maintain security coverage:</strong> Critical logs still in Analytics tier for real-time detection</li>
            <li><strong>Compliance friendly:</strong> All data retained as required, just at appropriate cost points</li>
            <li><strong>Scalable:</strong> Easy to adjust distribution as needs change</li>
          </ul>
        </div>

        <div style="background: #f8f9fa; padding: 25px; border-radius: 8px; margin-bottom: 30px;">
          <h3 style="margin-bottom: 15px;">🎛️ Interactive Distribution Calculator</h3>
          <p style="margin-bottom: 20px;">Adjust the sliders to see how different distributions affect costs:</p>
          
          <div style="margin-bottom: 15px;">
            <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 10px;">
              <span style="font-weight: 500;">Analytics Logs: <strong>${distribution.analytics} GB/day</strong></span>
            </div>
            <div style="width: 100%; height: 6px; background: #e0e0e0; border-radius: 3px;">
              <div style="width: ${(distribution.analytics/25)*100}%; height: 100%; background: #0066cc; border-radius: 3px;"></div>
            </div>
          </div>
          
          <div style="margin-bottom: 15px;">
            <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 10px;">
              <span style="font-weight: 500;">Basic Logs: <strong>${distribution.basic} GB/day</strong></span>
            </div>
            <div style="width: 100%; height: 6px; background: #e0e0e0; border-radius: 3px;">
              <div style="width: ${(distribution.basic/15)*100}%; height: 100%; background: #ffc107; border-radius: 3px;"></div>
            </div>
          </div>
          
          <div style="margin-bottom: 20px;">
            <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 10px;">
              <span style="font-weight: 500;">Data Lake: <strong>${distribution.dataLake} GB/day</strong></span>
            </div>
            <div style="width: 100%; height: 6px; background: #e0e0e0; border-radius: 3px;">
              <div style="width: ${(distribution.dataLake/25)*100}%; height: 100%; background: #6f42c1; border-radius: 3px;"></div>
            </div>
          </div>
          
          <div style="text-align: center; background: #e8f4fd; padding: 15px; border-radius: 8px; font-weight: bold; color: #0066cc;">
            Total Daily: ${totalVolume} GB | Monthly Cost: $${costs.total.total.toLocaleString()} | Annual Savings: $${(savings.amount * 12).toLocaleString()}
          </div>
        </div>

        <div style="background: #fff3cd; padding: 25px; border-radius: 8px; margin-bottom: 30px; border-left: 4px solid #ffc107;">
          <h3 style="color: #856404; margin-bottom: 15px;">📋 Log Classification Guide</h3>
          <p style="color: #856404; margin-bottom: 20px;">Based on your IT infrastructure, here's how to classify your current log sources:</p>
          
          <div style="display: grid; grid-template-columns: repeat(3, 1fr); gap: 20px;">
            <div>
              <h4 style="color: #0066cc; margin-bottom: 10px; font-size: 14px;">Analytics Logs:</h4>
              <ul style="font-size: 12px; margin: 0; padding-left: 15px; color: #333;">
                <li>Windows Security Events</li>
                <li>Linux Authentication Logs</li>
                <li>Network Firewall (alerts only)</li>
                <li>Critical Application Errors</li>
              </ul>
            </div>
            <div>
              <h4 style="color: #ffc107; margin-bottom: 10px; font-size: 14px;">Basic Logs:</h4>
              <ul style="font-size: 12px; margin: 0; padding-left: 15px; color: #333;">
                <li>Windows System Events</li>
                <li>Linux System Logs</li>
                <li>Performance Counters</li>
                <li>Application Debug Logs</li>
              </ul>
            </div>
            <div>
              <h4 style="color: #6f42c1; margin-bottom: 10px; font-size: 14px;">Data Lake:</h4>
              <ul style="font-size: 12px; margin: 0; padding-left: 15px; color: #333;">
                <li>Network Flow Logs</li>
                <li>Firewall Connection Logs</li>
                <li>Proxy Access Logs</li>
                <li>DNS Query Logs</li>
              </ul>
            </div>
          </div>
        </div>

        <div style="background: #e8f4fd; padding: 25px; border-radius: 8px; margin-bottom: 30px;">
          <h3 style="color: #0066cc; margin-bottom: 15px;">🎯 Key Benefits of Multi-Tier Approach:</h3>
          <ul style="font-size: 14px; line-height: 1.6; margin: 0; padding-left: 20px;">
            <li><strong>${savings.percentage}% cost reduction:</strong> From $${singleTierCost.toLocaleString()} to $${costs.total.total.toLocaleString()}/month</li>
            <li><strong>$${(savings.amount * 12).toLocaleString()} annual savings</strong> compared to single-tier approach</li>
            <li><strong>Maintain security coverage:</strong> Critical logs still in Analytics tier for real-time detection</li>
            <li><strong>Compliance friendly:</strong> All data retained as required, just at appropriate cost points</li>
            <li><strong>Scalable:</strong> Easy to adjust distribution as needs change</li>
          </ul>
        </div>

        <div style="background: #fff3cd; padding: 25px; border-radius: 8px; margin-bottom: 30px; border-left: 4px solid #dc3545;">
          <h3 style="color: #721c24; margin-bottom: 15px;">⚠️ Implementation Considerations:</h3>
          <ul style="font-size: 14px; line-height: 1.6; margin: 0; padding-left: 20px; color: #721c24;">
            <li><strong>Basic Logs limitations:</strong> 8-day interactive retention, limited query capabilities, no real-time alerts</li>
            <li><strong>Data Lake (Preview):</strong> Currently in preview, pricing may change at GA</li>
            <li><strong>Migration effort:</strong> Requires reconfiguring data collection rules and connectors</li>
            <li><strong>Query complexity:</strong> Cross-tier queries may require different approaches</li>
            <li><strong>Monitoring:</strong> Need to monitor which tier each log type is going to</li>
          </ul>
        </div>

        <div style="background: #d4edda; padding: 25px; border-radius: 8px; margin-bottom: 30px; border-left: 4px solid #28a745;">
          <h3 style="color: #155724; margin-bottom: 20px;">🚀 Implementation Roadmap</h3>
          
          <div style="margin-bottom: 20px;">
            <h4 style="color: #155724; font-size: 14px; margin-bottom: 10px;">Phase 1: Planning (Week 1-2)</h4>
            <ul style="font-size: 12px; margin: 0; padding-left: 20px; color: #155724;">
              <li>Audit current log sources and classify by security value</li>
              <li>Set up test workspace to validate tier assignments</li>
              <li>Update data collection rules and connector configurations</li>
            </ul>
          </div>
          
          <div style="margin-bottom: 20px;">
            <h4 style="color: #155724; font-size: 14px; margin-bottom: 10px;">Phase 2: Migration (Week 3-4)</h4>
            <ul style="font-size: 12px; margin: 0; padding-left: 20px; color: #155724;">
              <li>Migrate high-volume, low-value logs to Data Lake tier</li>
              <li>Move verbose system logs to Basic Logs tier</li>
              <li>Keep security-critical logs in Analytics tier</li>
            </ul>
          </div>
          
          <div>
            <h4 style="color: #155724; font-size: 14px; margin-bottom: 10px;">Phase 3: Optimization (Month 2+)</h4>
            <ul style="font-size: 12px; margin: 0; padding-left: 20px; color: #155724;">
              <li>Monitor costs and adjust distribution as needed</li>
              <li>Fine-tune retention policies per tier</li>
              <li>Develop cross-tier query strategies for investigations</li>
            </ul>
          </div>
        </div>

        <div style="margin-top: 30px; font-size: 11px; color: #666; text-align: left; border-top: 1px solid #eee; padding-top: 20px;">
          <p><strong>Disclaimer:</strong> Pricing based on current Azure Sentinel rates for ${region.replace('-', ' ').replace(/\b\w/g, l => l.toUpperCase())} region as of ${new Date().getFullYear()}. Data Lake pricing is preview rates and subject to change. This calculator provides estimates for planning purposes. Always validate with official Azure pricing calculator and consider your specific compliance and operational requirements.</p>
        </div>
      `;

      document.body.appendChild(tempDiv);

      // Generate PDF from the HTML content
      const canvas = await html2canvas(tempDiv, {
        width: 794,
        height: Math.max(tempDiv.scrollHeight, 2000), // Dynamic height based on content
        scale: 1.5,
        useCORS: true,
        allowTaint: true,
        backgroundColor: '#ffffff',
        logging: false
      });

      document.body.removeChild(tempDiv);

      const imgData = canvas.toDataURL('image/png', 0.95);
      const pdf = new jsPDF('p', 'mm', 'a4');
      
      const imgWidth = 210; // A4 width in mm
      const pageHeight = 297; // A4 height in mm (corrected)
      const imgHeight = (canvas.height * imgWidth) / canvas.width;
      let heightLeft = imgHeight;
      let position = 0;

      // First page
      pdf.addImage(imgData, 'PNG', 0, position, imgWidth, Math.min(imgHeight, pageHeight));
      heightLeft -= pageHeight;

      // Additional pages if needed
      while (heightLeft > 0) {
        position = -pageHeight;
        pdf.addPage();
        pdf.addImage(imgData, 'PNG', 0, position, imgWidth, imgHeight);
        heightLeft -= pageHeight;
      }

      // Save the PDF
      const timestamp = new Date().toISOString().split('T')[0];
      pdf.save(`Azure-Sentinel-Pricing-Analysis-${timestamp}.pdf`);
      
    } catch (error) {
      console.error('Error generating PDF:', error);
    } finally {
      setIsExporting(false);
    }
  };

  return (
    <Button 
      onClick={generatePDF} 
      disabled={isExporting}
      className="bg-azure-blue hover:bg-azure-dark text-white"
      data-testid="button-export-pdf"
    >
      {isExporting ? (
        <>
          <Loader2 className="mr-2 h-4 w-4 animate-spin" />
          Generating PDF...
        </>
      ) : (
        <>
          <FileDown className="mr-2 h-4 w-4" />
          Export PDF Report
        </>
      )}
    </Button>
  );
}
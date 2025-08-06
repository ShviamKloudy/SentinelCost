import { useState } from "react";
import { Button } from "@/components/ui/button";
import { FileDown, Loader2 } from "lucide-react";
import { DataDistribution, TierCosts, calculateSingleTierCost, calculateSavings } from "@/lib/pricing";
import jsPDF from "jspdf";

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
      const pdf = new jsPDF('p', 'mm', 'a4');
      const pageWidth = pdf.internal.pageSize.getWidth();
      const pageHeight = pdf.internal.pageSize.getHeight();
      const margin = 20;
      const centerX = pageWidth / 2;
      let currentY = margin;

      // Helper function to add text with automatic line wrapping
      const addText = (text: string, x: number, y: number, maxWidth?: number, options?: any) => {
        if (maxWidth) {
          const lines = pdf.splitTextToSize(text, maxWidth);
          pdf.text(lines, x, y, options);
          return y + (lines.length * 5);
        } else {
          pdf.text(text, x, y, options);
          return y + 5;
        }
      };

      // Helper function to check if we need a new page
      const checkNewPage = (requiredSpace: number) => {
        if (currentY + requiredSpace > pageHeight - margin) {
          pdf.addPage();
          currentY = margin;
        }
      };

      // Title
      pdf.setFontSize(20);
      pdf.setFont('helvetica', 'bold');
      currentY = addText('Azure Sentinel Multi-Tier Pricing Calculator', centerX, currentY, undefined, { align: 'center' });
      
      pdf.setFontSize(12);
      pdf.setFont('helvetica', 'normal');
      currentY = addText(`Optimize costs by splitting ${totalVolume} GB daily ingestion across different log tiers (${region.replace('-', ' ').replace(/\b\w/g, l => l.toUpperCase())} region)`, centerX, currentY + 5, undefined, { align: 'center' });
      
      currentY += 20;

      // Cost Comparison Cards
      checkNewPage(60);
      
      // Single Tier Box
      const boxWidth = 80;
      const boxHeight = 50;
      const leftBoxX = margin;
      const rightBoxX = pageWidth - margin - boxWidth;
      
      // Single Tier Card
      pdf.setFillColor(220, 53, 69);
      pdf.rect(leftBoxX, currentY, boxWidth, 15, 'F');
      pdf.setTextColor(255, 255, 255);
      pdf.setFontSize(14);
      pdf.setFont('helvetica', 'bold');
      pdf.text('Single Tier (Analytics Only)', leftBoxX + boxWidth/2, currentY + 10, { align: 'center' });
      
      pdf.setFillColor(248, 249, 250);
      pdf.rect(leftBoxX, currentY + 15, boxWidth, boxHeight - 15, 'F');
      pdf.setTextColor(0, 0, 0);
      pdf.setFontSize(24);
      pdf.setFont('helvetica', 'bold');
      pdf.text(`$${singleTierCost.toLocaleString()}/month`, leftBoxX + boxWidth/2, currentY + 30, { align: 'center' });
      
      pdf.setFontSize(10);
      pdf.setFont('helvetica', 'normal');
      pdf.text(`Analytics Logs (${totalVolume} GB/day): $${singleTierCost.toLocaleString()}`, leftBoxX + 2, currentY + 40);
      pdf.text(`Total Monthly: $${singleTierCost.toLocaleString()}`, leftBoxX + 2, currentY + 48);

      // Multi Tier Card
      pdf.setFillColor(40, 167, 69);
      pdf.rect(rightBoxX, currentY, boxWidth, 15, 'F');
      pdf.setTextColor(255, 255, 255);
      pdf.setFontSize(14);
      pdf.setFont('helvetica', 'bold');
      pdf.text('Optimized Multi-Tier', rightBoxX + boxWidth/2, currentY + 10, { align: 'center' });
      
      pdf.setFillColor(248, 249, 250);
      pdf.rect(rightBoxX, currentY + 15, boxWidth, boxHeight - 15, 'F');
      pdf.setTextColor(0, 0, 0);
      pdf.setFontSize(24);
      pdf.setFont('helvetica', 'bold');
      pdf.text(`$${costs.total.total.toLocaleString()}/month`, rightBoxX + boxWidth/2, currentY + 30, { align: 'center' });
      
      pdf.setFontSize(10);
      pdf.setFont('helvetica', 'normal');
      pdf.setTextColor(40, 167, 69);
      pdf.text(`💰 Save $${savings.amount.toLocaleString()}/month (${savings.percentage}%)`, rightBoxX + boxWidth/2, currentY + 38, { align: 'center' });
      
      pdf.setTextColor(0, 0, 0);
      pdf.text(`Analytics: ${distribution.analytics} GB/day - $${costs.analytics.total.toLocaleString()}`, rightBoxX + 2, currentY + 45);
      pdf.text(`Basic: ${distribution.basic} GB/day - $${costs.basic.total.toLocaleString()}`, rightBoxX + 2, currentY + 49);
      pdf.text(`Data Lake: ${distribution.dataLake} GB/day - $${costs.dataLake.total.toLocaleString()}`, rightBoxX + 2, currentY + 53);

      currentY += boxHeight + 20;

      // Recommended Data Distribution Strategy
      checkNewPage(80);
      pdf.setFontSize(16);
      pdf.setFont('helvetica', 'bold');
      currentY = addText('🎯 Recommended Data Distribution Strategy', margin, currentY);
      currentY += 5;

      // Three tier boxes
      const tierBoxWidth = 50;
      const spacing = 10;
      const startX = margin;

      // Analytics Tier
      pdf.setFillColor(232, 244, 253);
      pdf.rect(startX, currentY, tierBoxWidth, 50, 'F');
      pdf.setDrawColor(0, 102, 204);
      pdf.setLineWidth(2);
      pdf.line(startX, currentY, startX, currentY + 50);
      
      pdf.setTextColor(0, 102, 204);
      pdf.setFontSize(12);
      pdf.setFont('helvetica', 'bold');
      pdf.text('📊 Analytics Logs', startX + 2, currentY + 8);
      pdf.text(`(${distribution.analytics} GB/day)`, startX + 2, currentY + 14);
      pdf.setFontSize(10);
      pdf.text(`${Math.round((distribution.analytics/totalVolume)*100)}% of total data`, startX + 2, currentY + 20);
      pdf.text(`Rate: $5.17/GB`, startX + 2, currentY + 26);
      
      pdf.setTextColor(0, 0, 0);
      pdf.setFontSize(8);
      const analyticsItems = [
        '• Authentication & identity logs',
        '• Security events from Windows/Linux', 
        '• Endpoint detection (EDR/XDR)',
        '• Critical application logs',
        '• Azure AD sign-ins & audit'
      ];
      let itemY = currentY + 32;
      analyticsItems.forEach(item => {
        pdf.text(item, startX + 2, itemY);
        itemY += 3;
      });

      // Basic Tier
      const basicX = startX + tierBoxWidth + spacing;
      pdf.setFillColor(255, 243, 205);
      pdf.rect(basicX, currentY, tierBoxWidth, 50, 'F');
      pdf.setDrawColor(255, 193, 7);
      pdf.setLineWidth(2);
      pdf.line(basicX, currentY, basicX, currentY + 50);
      
      pdf.setTextColor(255, 193, 7);
      pdf.setFontSize(12);
      pdf.setFont('helvetica', 'bold');
      pdf.text('📋 Basic Logs', basicX + 2, currentY + 8);
      pdf.text(`(${distribution.basic} GB/day)`, basicX + 2, currentY + 14);
      pdf.setFontSize(10);
      pdf.text(`${Math.round((distribution.basic/totalVolume)*100)}% of total data`, basicX + 2, currentY + 20);
      pdf.text(`Rate: $1.22/GB`, basicX + 2, currentY + 26);
      
      pdf.setTextColor(0, 0, 0);
      pdf.setFontSize(8);
      const basicItems = [
        '• Verbose system logs',
        '• Performance counters',
        '• Non-critical application logs',
        '• Backup and maintenance logs',
        '• Debug/trace logs'
      ];
      itemY = currentY + 32;
      basicItems.forEach(item => {
        pdf.text(item, basicX + 2, itemY);
        itemY += 3;
      });

      // Data Lake Tier  
      const lakeX = basicX + tierBoxWidth + spacing;
      pdf.setFillColor(248, 240, 252);
      pdf.rect(lakeX, currentY, tierBoxWidth, 50, 'F');
      pdf.setDrawColor(111, 66, 193);
      pdf.setLineWidth(2);
      pdf.line(lakeX, currentY, lakeX, currentY + 50);
      
      pdf.setTextColor(111, 66, 193);
      pdf.setFontSize(12);
      pdf.setFont('helvetica', 'bold');
      pdf.text('🏊 Data Lake', lakeX + 2, currentY + 8);
      pdf.text(`(${distribution.dataLake} GB/day)`, lakeX + 2, currentY + 14);
      pdf.setFontSize(10);
      pdf.text(`${Math.round((distribution.dataLake/totalVolume)*100)}% of total data`, lakeX + 2, currentY + 20);
      pdf.text(`Rate: $0.16/GB`, lakeX + 2, currentY + 26);
      
      pdf.setTextColor(0, 0, 0);
      pdf.setFontSize(8);
      const lakeItems = [
        '• Network firewall logs',
        '• Proxy/web gateway logs',
        '• DNS query logs',
        '• Network flow logs',
        '• Historical compliance data'
      ];
      itemY = currentY + 32;
      lakeItems.forEach(item => {
        pdf.text(item, lakeX + 2, itemY);
        itemY += 3;
      });

      currentY += 60;

      // Detailed Cost Breakdown Table
      checkNewPage(70);
      pdf.setTextColor(0, 0, 0);
      pdf.setFontSize(16);
      pdf.setFont('helvetica', 'bold');
      currentY = addText('💰 Detailed Cost Breakdown (6-month retention)', margin, currentY);
      currentY += 10;

      // Table headers
      const tableStartY = currentY;
      const colWidths = [35, 25, 25, 25, 25, 25];
      const colX = [margin];
      for (let i = 1; i < colWidths.length; i++) {
        colX.push(colX[i-1] + colWidths[i-1]);
      }

      pdf.setFillColor(0, 102, 204);
      pdf.rect(margin, currentY, pageWidth - 2*margin, 8, 'F');
      pdf.setTextColor(255, 255, 255);
      pdf.setFontSize(10);
      pdf.setFont('helvetica', 'bold');
      
      const headers = ['Tier', 'Daily Volume', 'Monthly Volume', 'Ingestion Cost', 'Retention Cost', 'Total Cost'];
      headers.forEach((header, i) => {
        pdf.text(header, colX[i] + 2, currentY + 6);
      });
      currentY += 8;

      // Table rows
      const tableData = [
        ['Analytics Logs', `${distribution.analytics} GB`, `${(distribution.analytics * 30).toFixed(0)} GB`, `$${costs.analytics.ingestion.toLocaleString()}`, `$${costs.analytics.retention.toLocaleString()}`, `$${costs.analytics.total.toLocaleString()}`],
        ['Basic Logs', `${distribution.basic} GB`, `${(distribution.basic * 30).toFixed(0)} GB`, `$${costs.basic.ingestion.toLocaleString()}`, `$${costs.basic.retention.toLocaleString()}*`, `$${costs.basic.total.toLocaleString()}`],
        ['Data Lake', `${distribution.dataLake} GB`, `${(distribution.dataLake * 30).toFixed(0)} GB`, `$${costs.dataLake.ingestion.toLocaleString()}`, `$${costs.dataLake.retention.toLocaleString()}**`, `$${costs.dataLake.total.toLocaleString()}`],
        ['TOTAL', `${totalVolume} GB`, `${(totalVolume * 30).toFixed(0)} GB`, `$${costs.total.ingestion.toLocaleString()}`, `$${costs.total.retention.toLocaleString()}`, `$${costs.total.total.toLocaleString()}`]
      ];

      pdf.setTextColor(0, 0, 0);
      pdf.setFont('helvetica', 'normal');
      
      tableData.forEach((row, rowIndex) => {
        const isTotal = rowIndex === tableData.length - 1;
        if (isTotal) {
          pdf.setFillColor(232, 244, 253);
          pdf.rect(margin, currentY, pageWidth - 2*margin, 6, 'F');
          pdf.setFont('helvetica', 'bold');
        } else {
          pdf.setFillColor(rowIndex % 2 === 0 ? 248 : 255, 249, 250);
          pdf.rect(margin, currentY, pageWidth - 2*margin, 6, 'F');
        }
        
        row.forEach((cell, colIndex) => {
          pdf.text(cell, colX[colIndex] + 2, currentY + 4);
        });
        currentY += 6;
        
        if (isTotal) pdf.setFont('helvetica', 'normal');
      });

      currentY += 5;
      pdf.setFontSize(8);
      pdf.text('*Basic Logs: 30-day free retention, then standard rates apply', margin, currentY);
      currentY += 4;
      pdf.text('**Data Lake: 30-day free retention during preview, then $0.067/GB/month storage', margin, currentY);
      currentY += 15;

      // Add new page for remaining content
      pdf.addPage();
      currentY = margin;

      // Key Benefits
      pdf.setTextColor(0, 0, 0);
      pdf.setFontSize(16);
      pdf.setFont('helvetica', 'bold');
      currentY = addText('🎯 Key Benefits of Multi-Tier Approach:', margin, currentY);
      currentY += 5;

      pdf.setFontSize(12);
      pdf.setFont('helvetica', 'normal');
      const benefits = [
        `${savings.percentage}% cost reduction: From $${singleTierCost.toLocaleString()} to $${costs.total.total.toLocaleString()}/month`,
        `$${(savings.amount * 12).toLocaleString()} annual savings compared to single-tier approach`,
        'Maintain security coverage: Critical logs still in Analytics tier for real-time detection',
        'Compliance friendly: All data retained as required, just at appropriate cost points',
        'Scalable: Easy to adjust distribution as needs change'
      ];

      benefits.forEach(benefit => {
        currentY = addText(`• ${benefit}`, margin + 5, currentY, pageWidth - 2*margin - 5);
        currentY += 2;
      });

      currentY += 10;

      // Implementation Considerations
      pdf.setFontSize(16);
      pdf.setFont('helvetica', 'bold');
      currentY = addText('⚠️ Implementation Considerations:', margin, currentY);
      currentY += 5;

      pdf.setFontSize(12);
      pdf.setFont('helvetica', 'normal');
      const considerations = [
        'Basic Logs limitations: 8-day interactive retention, limited query capabilities, no real-time alerts',
        'Data Lake (Preview): Currently in preview, pricing may change at GA',
        'Migration effort: Requires reconfiguring data collection rules and connectors',
        'Query complexity: Cross-tier queries may require different approaches',
        'Monitoring: Need to monitor which tier each log type is going to'
      ];

      considerations.forEach(consideration => {
        currentY = addText(`• ${consideration}`, margin + 5, currentY, pageWidth - 2*margin - 5);
        currentY += 2;
      });

      currentY += 10;

      // Implementation Roadmap
      pdf.setFontSize(16);
      pdf.setFont('helvetica', 'bold');
      currentY = addText('🚀 Implementation Roadmap', margin, currentY);
      currentY += 10;

      // Phase 1
      pdf.setFontSize(14);
      pdf.setFont('helvetica', 'bold');
      currentY = addText('Phase 1: Planning (Week 1-2)', margin, currentY);
      currentY += 5;
      
      pdf.setFontSize(10);
      pdf.setFont('helvetica', 'normal');
      const phase1 = [
        'Audit current log sources and classify by security value',
        'Set up test workspace to validate tier assignments', 
        'Update data collection rules and connector configurations'
      ];
      phase1.forEach(item => {
        currentY = addText(`• ${item}`, margin + 5, currentY, pageWidth - 2*margin - 5);
        currentY += 1;
      });
      currentY += 5;

      // Phase 2
      pdf.setFontSize(14);
      pdf.setFont('helvetica', 'bold');
      currentY = addText('Phase 2: Migration (Week 3-4)', margin, currentY);
      currentY += 5;
      
      pdf.setFontSize(10);
      pdf.setFont('helvetica', 'normal');
      const phase2 = [
        'Migrate high-volume, low-value logs to Data Lake tier',
        'Move verbose system logs to Basic Logs tier',
        'Keep security-critical logs in Analytics tier'
      ];
      phase2.forEach(item => {
        currentY = addText(`• ${item}`, margin + 5, currentY, pageWidth - 2*margin - 5);
        currentY += 1;
      });
      currentY += 5;

      // Phase 3
      pdf.setFontSize(14);  
      pdf.setFont('helvetica', 'bold');
      currentY = addText('Phase 3: Optimization (Month 2+)', margin, currentY);
      currentY += 5;
      
      pdf.setFontSize(10);
      pdf.setFont('helvetica', 'normal');
      const phase3 = [
        'Monitor costs and adjust distribution as needed',
        'Fine-tune retention policies per tier',
        'Develop cross-tier query strategies for investigations'
      ];
      phase3.forEach(item => {
        currentY = addText(`• ${item}`, margin + 5, currentY, pageWidth - 2*margin - 5);
        currentY += 1;
      });

      // Footer disclaimer
      currentY = pageHeight - 30;
      pdf.setFontSize(8);
      pdf.setFont('helvetica', 'normal');
      const disclaimer = `Disclaimer: Pricing based on current Azure Sentinel rates for ${region.replace('-', ' ').replace(/\b\w/g, l => l.toUpperCase())} region as of ${new Date().getFullYear()}. Data Lake pricing is preview rates and subject to change. This calculator provides estimates for planning purposes. Always validate with official Azure pricing calculator and consider your specific compliance and operational requirements.`;
      addText(disclaimer, margin, currentY, pageWidth - 2*margin);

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
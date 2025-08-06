export interface PricingRates {
  analytics: number;
  basic: number;
  dataLake: number;
  retentionAnalytics: number;
  retentionBasic: number;
  retentionDataLake: number;
}

export interface RegionPricing {
  [key: string]: PricingRates;
}

export const REGION_PRICING: RegionPricing = {
  'southeast-asia': {
    analytics: 5.17,
    basic: 1.22,
    dataLake: 0.16,
    retentionAnalytics: 0.109,
    retentionBasic: 0.109,
    retentionDataLake: 0.067,
  },
  'east-us': {
    analytics: 2.96,
    basic: 0.70,
    dataLake: 0.10,
    retentionAnalytics: 0.062,
    retentionBasic: 0.062,
    retentionDataLake: 0.044,
  },
  'west-europe': {
    analytics: 3.55,
    basic: 0.84,
    dataLake: 0.12,
    retentionAnalytics: 0.075,
    retentionBasic: 0.075,
    retentionDataLake: 0.053,
  },
  'australia-east': {
    analytics: 4.73,
    basic: 1.12,
    dataLake: 0.15,
    retentionAnalytics: 0.100,
    retentionBasic: 0.100,
    retentionDataLake: 0.062,
  },
};

export interface DataDistribution {
  analytics: number;
  basic: number;
  dataLake: number;
}

export interface CostBreakdown {
  ingestion: number;
  retention: number;
  total: number;
}

export interface TierCosts {
  analytics: CostBreakdown;
  basic: CostBreakdown;
  dataLake: CostBreakdown;
  total: CostBreakdown;
}

export function calculateCosts(
  distribution: DataDistribution,
  region: string,
  retentionMonths: number = 6
): TierCosts {
  const rates = REGION_PRICING[region];
  if (!rates) {
    throw new Error(`Pricing not available for region: ${region}`);
  }

  const daysPerMonth = 30;
  const retentionExtraMonths = retentionMonths - 1; // First month included in ingestion

  // Analytics costs
  const analyticsIngestion = distribution.analytics * daysPerMonth * rates.analytics;
  const analyticsRetention = distribution.analytics * daysPerMonth * retentionExtraMonths * rates.retentionAnalytics;
  const analyticsTotal = analyticsIngestion + analyticsRetention;

  // Basic costs (30 days free retention)
  const basicIngestion = distribution.basic * daysPerMonth * rates.basic;
  const basicRetentionMonths = Math.max(0, retentionExtraMonths); // 30 days free
  const basicRetention = distribution.basic * daysPerMonth * basicRetentionMonths * rates.retentionBasic;
  const basicTotal = basicIngestion + basicRetention;

  // Data Lake costs (30 days free retention during preview)
  const dataLakeIngestion = distribution.dataLake * daysPerMonth * rates.dataLake;
  const dataLakeRetentionMonths = Math.max(0, retentionExtraMonths); // 30 days free
  const dataLakeRetention = distribution.dataLake * daysPerMonth * dataLakeRetentionMonths * rates.retentionDataLake;
  const dataLakeTotal = dataLakeIngestion + dataLakeRetention;

  return {
    analytics: {
      ingestion: Math.round(analyticsIngestion),
      retention: Math.round(analyticsRetention),
      total: Math.round(analyticsTotal),
    },
    basic: {
      ingestion: Math.round(basicIngestion),
      retention: Math.round(basicRetention),
      total: Math.round(basicTotal),
    },
    dataLake: {
      ingestion: Math.round(dataLakeIngestion),
      retention: Math.round(dataLakeRetention),
      total: Math.round(dataLakeTotal),
    },
    total: {
      ingestion: Math.round(analyticsIngestion + basicIngestion + dataLakeIngestion),
      retention: Math.round(analyticsRetention + basicRetention + dataLakeRetention),
      total: Math.round(analyticsTotal + basicTotal + dataLakeTotal),
    },
  };
}

export function calculateSingleTierCost(totalVolume: number, region: string): number {
  const rates = REGION_PRICING[region];
  if (!rates) {
    throw new Error(`Pricing not available for region: ${region}`);
  }

  const daysPerMonth = 30;
  const retentionMonths = 6;
  const retentionExtraMonths = retentionMonths - 1;

  const ingestion = totalVolume * daysPerMonth * rates.analytics;
  const retention = totalVolume * daysPerMonth * retentionExtraMonths * rates.retentionAnalytics;

  return Math.round(ingestion + retention);
}

export function calculateSavings(multiTierCost: number, singleTierCost: number): {
  amount: number;
  percentage: number;
} {
  const amount = singleTierCost - multiTierCost;
  const percentage = Math.round((amount / singleTierCost) * 100);

  return {
    amount,
    percentage,
  };
}

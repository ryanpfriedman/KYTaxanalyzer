export interface TaxRule {
  category: string;
  keywords: string[];
  description: string;
  deductible: boolean;
  notes?: string;
  isExempt?: boolean;
}

export const taxRules: TaxRule[] = [
  {
    category: "Chemicals",
    keywords: ["herbicide", "pesticide", "insecticide", "fungicide", "chemical", "roundup"],
    description: "Chemicals applied to crops or land",
    deductible: true
  },
  {
    category: "Feed",
    keywords: ["hay", "grain", "feed", "supplement", "mineral", "salt block"],
    description: "Feed for livestock",
    deductible: true,
    isExempt: true,
    notes: "Exempt from KY Sales Tax with Ag Exemption Number"
  },
  {
    category: "Fertilizers",
    keywords: ["fertilizer", "lime", "soil amendment", "nitrogen", "potash"],
    description: "Fertilizer and lime",
    deductible: true,
    isExempt: true
  },
  {
    category: "Gas/Fuel",
    keywords: ["diesel", "gasoline", "fuel", "oil", "propane", "kerosene"],
    description: "Fuel for farm machinery",
    deductible: true
  },
  {
    category: "Seeds/Plants",
    keywords: ["seed", "plant", "transplant", "bulb", "sapling"],
    description: "Seeds and plants for cultivation",
    deductible: true,
    isExempt: true
  },
  {
    category: "Veterinary",
    keywords: ["vet", "vaccine", "medicine", "breeding", "shoeing", "dewormer"],
    description: "Veterinary, breeding, and medicine",
    deductible: true
  },
  {
    category: "Repairs/Maintenance",
    keywords: ["repair", "maintenance", "part", "service", "mechanic", "tire", "oil change"],
    description: "Repairs and maintenance of farm property",
    deductible: true
  },
  {
    category: "Supplies",
    keywords: ["supply", "tool", "hardware", "fencing", "post", "wire", "staple", "nail"],
    description: "Supplies purchased for use in farm operations",
    deductible: true
  },
  {
    category: "Labor Hired",
    keywords: ["labor", "wages", "contractor", "help"],
    description: "Labor hired (less employment credits)",
    deductible: true
  },
  {
    category: "Utilities",
    keywords: ["electric", "water", "utility"],
    description: "Farm share of utilities",
    deductible: true
  },
  {
    category: "Capital Assets (Depreciable)",
    keywords: ["tractor", "combine", "truck", "trailer", "building", "barn", "shed", "plow", "discs"],
    description: "Large assets that may qualify for Section 179 or Bonus Depreciation",
    deductible: false, 
    notes: "May qualify for Section 179 Expensing (up to $1.22M in 2024) or Bonus Depreciation (60% in 2024). Consult a tax pro."
  }
];

export const analyzeExpense = (description: string): TaxRule | null => {
  const lowerDesc = description.toLowerCase();
  for (const rule of taxRules) {
    if (rule.keywords.some(k => lowerDesc.includes(k))) {
      return rule;
    }
  }
  return null;
};

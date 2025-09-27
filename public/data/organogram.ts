export const organogram = [
  {
    id: "executive-chairman",
    name: "Executive Chairman",
    role: "Zamfara State Internal Revenue Service",
    children: [
      {
        id: "director-tax-operations",
        name: "Director",
        role: "Corporate Service",
        children: [
          { id: "assessment-unit", name: "Head", role: " Finance & Account" },
          { id: "collection-unit", name: "Head", role: "Human Resource" },
          { id: "monitoring-unit", name: "Head", role: "Human Resource" },
          {
            id: "enforcement-unit",
            name: "Head",
            role: "Information Communication Technology (ICT)",
          },
          {
            id: "enforcement-uni",
            name: "Head",
            role: "Planning,Strategy Reporting UnitResearch & Statistics",
          },
        ],
      },
      {
        id: "director-admin-finance",
        name: "Director",
        role: "Revenue Operations",
        children: [
          {
            id: "human-resources-unit",
            name: "Head",
            role: "Collection, Accounting & Taxpayer Service",
          },
          {
            id: "accounts-unit",
            name: "Head",
            role: "Ministries, Department & Agency’s (MDA’s)",
          },
          { id: "procurement-unit", name: "Head", role: "Pay As You Earn" },
          { id: "audit-unit", name: "Head", role: "Personal Income Tax" },
          { id: "other-taxes", name: "Head", role: "Other Taxes" },
        ],
      },
      {
        id: "director-investigation",
        name: "Director",
        role: "Compliance & Enforcement",
        children: [
          {
            id: "compliance-unit",
            name: "Head",
            role: "Tax Audit, Investigation & Debt Managemnent",
          },
          {
            id: "litigation-uni",
            name: "Head",
            role: "Information, Intelligence & Enforcement",
          },
          {
            id: "intelligence-unit",
            name: "Head",
            role: "Legal & Prosecution",
          },
        ],
      },
    ],
  },
];

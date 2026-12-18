// Every public topic needs an explicit, confirmed status.
export const levels = {
  learning: "Currently learning",
  practised: "Practised",
  handsOn: "Hands-on experience",
  implemented: "Completed implementation",
};
const hidden = (names) => names.map((name) => ({ name, status: "hidden" }));
export const erpTopics = [
  {
    title: "Technical development",
    topics: [
      { name: "Sage X3 ERP", status: "learning" },
      { name: "ERP customization", status: "learning" },
      ...hidden([
        "Sage X3 4GL",
        "Tables",
        "Data Dictionary",
        "Screens",
        "Windows",
        "Objects",
        "Functions",
        "Actions",
        "Field Actions",
        "Entry Points",
        "Processing",
        "Workflows",
        "Inquiries",
        "Query Tools",
        "Import and Export",
      ]),
    ],
  },
  {
    title: "Functional knowledge",
    topics: [
      { name: "Business processes", status: "learning" },
      { name: "Business process automation", status: "learning" },
      ...hidden([
        "Purchasing",
        "Sales",
        "Inventory",
        "Customer Management",
        "Supplier Management",
        "Products",
        "Product Sites",
        "Master Data",
        "Approval Processes",
        "Business Reporting",
      ]),
    ],
  },
];

// Only store public-safe content here, even in drafts.
export const caseStudies = [
  "Purchase Request Approval Workflow",
  "Customer Inquiry",
  "Product and Inventory Inquiry",
  "Custom ERP Screens",
  "Approval Authorization",
  "Master Data Management",
  "Import and Export",
  "Purchase Order Processing",
].map((title) => ({
  title,
  requirement: "",
  problem: "",
  approach: "",
  implementation: "",
  technologies: [],
  result: "",
  learning: "",
  screenshot: "",
  published: false,
}));

export const articles = []; // {title,href,published}

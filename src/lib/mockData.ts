import { DashboardMetrics, JobApplication, InterviewQuestion, Resume } from "./types";

export const mockMetrics: DashboardMetrics = {
  atsScore: 72,
  resumeStrength: 68,
  linkedinScore: 55,
  naukriScore: 61,
  recruiterVisibility: 48,
  jobMatchScore: 78,
  skillGapScore: 65,
  applicationStats: {
    total: 24,
    interviews: 6,
    offers: 2,
    rejected: 8,
  },
};

export const mockApplications: JobApplication[] = [
  { id: "1", company: "TCS", role: "Data Analyst", status: "interview", appliedDate: "2026-06-01", matchScore: 82, nextAction: "Technical round on June 15" },
  { id: "2", company: "Infosys", role: "Business Analyst", status: "shortlisted", appliedDate: "2026-05-28", matchScore: 75 },
  { id: "3", company: "Wipro", role: "Data Engineer", status: "applied", appliedDate: "2026-06-05", matchScore: 68 },
  { id: "4", company: "Accenture", role: "Power BI Developer", status: "offered", appliedDate: "2026-05-15", matchScore: 90 },
  { id: "5", company: "Cognizant", role: "Data Scientist", status: "rejected", appliedDate: "2026-05-20", matchScore: 55 },
  { id: "6", company: "HCL Tech", role: "Data Analyst", status: "applied", appliedDate: "2026-06-08", matchScore: 71 },
];

export const mockResumes: Resume[] = [
  { id: "1", title: "Data Analyst Resume", targetRole: "Data Analyst", atsScore: 78, lastModified: "2026-06-10", template: "Modern" },
  { id: "2", title: "Business Analyst Resume", targetRole: "Business Analyst", atsScore: 65, lastModified: "2026-06-05", template: "Corporate" },
  { id: "3", title: "Data Engineer Resume", targetRole: "Data Engineer", atsScore: 71, lastModified: "2026-05-30", template: "Technical" },
];

export const mockInterviewQuestions: InterviewQuestion[] = [
  { id: "1", category: "technical", question: "Explain the difference between INNER JOIN and LEFT JOIN with an example.", difficulty: "medium", topic: "SQL" },
  { id: "2", category: "technical", question: "How would you optimize a slow SQL query?", difficulty: "hard", topic: "SQL" },
  { id: "3", category: "technical", question: "What are DAX measures in Power BI? How do they differ from calculated columns?", difficulty: "medium", topic: "Power BI" },
  { id: "4", category: "behavioral", question: "Tell me about a time you had to present complex data insights to non-technical stakeholders.", difficulty: "medium", topic: "Communication" },
  { id: "5", category: "hr", question: "Why are you looking for a change from your current role?", difficulty: "easy", topic: "General" },
  { id: "6", category: "technical", question: "Explain the concept of normalization in databases.", difficulty: "medium", topic: "SQL" },
  { id: "7", category: "scenario", question: "You are given a dataset with 30% missing values. How would you handle this?", difficulty: "hard", topic: "Python" },
  { id: "8", category: "technical", question: "What is the difference between supervised and unsupervised learning?", difficulty: "easy", topic: "Machine Learning" },
];

export const skillRoadmaps = {
  "MIS Executive → Data Analyst": {
    steps: [
      { title: "Excel Mastery", duration: "1 month", skills: ["Advanced Excel", "Pivot Tables", "Power Query"], resources: ["Excel for Data Analysis - Coursera"] },
      { title: "SQL Fundamentals", duration: "2 months", skills: ["SQL Queries", "Joins", "Aggregations", "Window Functions"], resources: ["Mode SQL Tutorial", "LeetCode SQL"] },
      { title: "Python for Data", duration: "2 months", skills: ["Pandas", "NumPy", "Matplotlib", "Data Cleaning"], resources: ["Python for Everybody - Coursera"] },
      { title: "Data Visualization", duration: "1.5 months", skills: ["Power BI", "Tableau Basics", "Storytelling with Data"], resources: ["Power BI Microsoft Learn"] },
      { title: "Statistics & Analytics", duration: "1 month", skills: ["Descriptive Statistics", "Hypothesis Testing", "A/B Testing"], resources: ["Statistics for Data Science"] },
    ],
    missingSkills: ["Python", "SQL", "Power BI", "Statistics", "Tableau"],
    missingCertifications: ["Google Data Analytics Certificate", "Microsoft PL-300"],
    salaryGrowth: "₹3-5 LPA → ₹6-10 LPA",
    timeline: "7-8 months",
  },
  "Data Analyst → Data Engineer": {
    steps: [
      { title: "Advanced Python", duration: "1.5 months", skills: ["PySpark", "Airflow Basics", "Object-Oriented Python"], resources: ["Apache Spark Documentation"] },
      { title: "Cloud Fundamentals", duration: "2 months", skills: ["Azure Data Factory", "AWS Glue", "GCP BigQuery"], resources: ["Azure Fundamentals AZ-900"] },
      { title: "Big Data Technologies", duration: "2 months", skills: ["Apache Spark", "Hadoop", "Kafka", "Delta Lake"], resources: ["Databricks Academy"] },
      { title: "Data Warehousing", duration: "1.5 months", skills: ["Snowflake", "dbt", "Dimensional Modeling"], resources: ["dbt Learn", "Snowflake University"] },
      { title: "Orchestration & DevOps", duration: "1 month", skills: ["Apache Airflow", "Docker", "CI/CD", "Git"], resources: ["Airflow Documentation"] },
    ],
    missingSkills: ["PySpark", "Azure/AWS", "Airflow", "Snowflake", "dbt"],
    missingCertifications: ["Azure Data Engineer DP-203", "AWS Data Analytics"],
    salaryGrowth: "₹6-10 LPA → ₹12-20 LPA",
    timeline: "8-10 months",
  },
};

export const naukriOptimizationData = {
  headline: "Data Analyst | SQL | Python | Power BI | 3+ Years Experience | Business Intelligence | Insights Driven",
  summary: "Results-driven Data Analyst with 3+ years of experience transforming complex datasets into actionable business insights. Proficient in SQL, Python, Power BI, and advanced Excel. Demonstrated expertise in building interactive dashboards, automating reports, and supporting data-driven decision making across Sales, Finance, and Operations domains.",
  keySkills: ["SQL", "Python", "Power BI", "Advanced Excel", "Data Analysis", "Business Intelligence", "Tableau", "Data Visualization", "ETL", "Statistical Analysis"],
  scores: {
    naukriScore: 61,
    recruiterVisibility: 48,
    completeness: 72,
    keywordCoverage: 55,
  },
  missingKeywords: ["Apache Spark", "Azure", "Machine Learning", "dbt", "Snowflake"],
  recommendations: [
    "Add at least 15-20 key skills to maximize recruiter search hits",
    "Include certifications like Google Data Analytics or Microsoft PL-300",
    "Update headline to include current industry and specialization",
    "Add a project portfolio link to increase credibility",
    "Set job alert preferences to appear in active candidate pool",
  ],
};

// AI / Data Science Portfolio Data
// All content for Karthik Reddy's portfolio website

const portfolioData = {
  personalInfo: {
    name: "KARTHIK REDDY",
    title: "Data Scientist",
    location: "Jersey City, NJ",
    phone: "+1 (201) 589-7324",
    email: "karthikreddy171311@gmail.com",
    linkedin: "https://www.linkedin.com/in/karthik-reddy-68981ab0/",
    profileImage: "/image.png",
    resume: "#"
  },

  summary: "Data Scientist with 2+ years of experience applying Machine Learning and AI in healthcare and banking, delivering measurable impact including 18% improvement in risk prediction accuracy and 15% increase in campaign ROI. Skilled in end-to-end Data Science workflows, from data preprocessing and feature engineering to model development and deployment using Python, SQL, Scikit-learn, and AWS SageMaker. Experienced in building scalable data pipelines, real-time inference systems with FastAPI, and model monitoring using MLflow, with working exposure to NLP and Generative AI applications.",

  skills: {
    programmingDataProcessing: [
      "Python",
      "SQL",
      "Pandas",
      "NumPy"
    ],
    machineLearningAI: [
      "Machine Learning (ML)",
      "Supervised & Unsupervised Learning",
      "XGBoost",
      "Random Forest",
      "Scikit-learn",
      "Natural Language Processing (NLP)",
      "Deep Learning (PyTorch, TensorFlow)",
      "Time Series Forecasting"
    ],
    generativeAiModernSystems: [
      "Generative AI",
      "Transformer Models (BERT, GPT-2)",
      "Retrieval-Augmented Generation (RAG)",
      "Agentic AI (Basic Understanding)",
      "Prompt Engineering",
      "LangChain (Basic)"
    ],
    mlOpsDeployment: [
      "MLflow",
      "Model Monitoring & Drift Detection",
      "CI/CD for ML",
      "Docker",
      "FastAPI",
      "REST APIs",
      "AWS SageMaker",
      "AWS S3",
      "EC2"
    ],
    dataEngineeringPipelines: [
      "ETL/ELT Pipelines",
      "Apache Airflow",
      "Data Pipelines",
      "Feature Engineering",
      "Data Preprocessing"
    ],
    visualizationAnalytics: [
      "Tableau",
      "Power BI",
      "Seaborn"
    ],
    statisticalAnalyticalMethods: [
      "Hypothesis Testing",
      "A/B Testing",
      "Time Series Analysis",
      "Regression Analysis",
      "Dimensionality Reduction (PCA)",
      "Cross-Validation"
    ],
    toolsPlatforms: [
      "Git",
      "Jira",
      "PostgreSQL",
      "MySQL"
    ]
  },

  experience: [
    {
      company: "Centene Corporation",
      role: "Data Scientist",
      location: "Saint Louis, MO",
      duration: "Oct 2024 - Present",
      achievements: [
        "Developed Machine Learning models using XGBoost and Scikit-learn to identify high-risk patients, improving readmission prediction accuracy by 18% and enabling earlier clinical interventions.",
        "Built scalable data pipelines using Python, SQL, and AWS SageMaker to process clinical datasets, reducing model training time by 30% and improving pipeline reliability.",
        "Integrated real-time inference into backend systems using FastAPI and REST APIs, enabling sub-second patient risk scoring across clinical workflows.",
        "Improved model performance through hyperparameter tuning and cross-validation, increasing precision-recall balance and reducing false positives in care recommendations.",
        "Established model monitoring workflows using MLflow to track performance and detect drift, ensuring stability and compliance with healthcare standards.",
        "Applied SHAP-based explainability techniques to interpret model outputs, improving transparency and trust among clinical stakeholders effectively.",
        "Worked closely with clinicians, product managers, and engineering teams to translate requirements into deployable machine learning solutions used in care management systems.",
        "Deployed end-to-end machine learning pipelines on AWS SageMaker with CI/CD integration, enabling automated retraining and reducing manual operational effort."
      ]
    },
    {
      company: "PNB",
      role: "Junior Data Scientist",
      location: "India",
      duration: "Aug 2022 - Sep 2023",
      achievements: [
        "Built customer segmentation models using clustering techniques in Scikit-learn, improving campaign targeting and increasing marketing ROI by 15%.",
        "Designed and automated ETL pipelines using Python, SQL, and Apache Airflow to process over 5M+ records, reducing manual data processing time by 40%.",
        "Developed time series forecasting models using Prophet to predict customer behavior trends and support retention strategy planning effectively.",
        "Performed data preprocessing and feature engineering on financial datasets, improving input quality and consistency for downstream machine learning models.",
        "Created interactive Tableau dashboards to visualize customer insights, enabling faster and more informed business decisions across teams effectively.",
        "Implemented model evaluation workflows using cross-validation and performance metrics, ensuring robustness and generalization of predictive models.",
        "Collaborated with business and marketing teams to convert analytical findings into actionable strategies for customer retention and targeting.",
        "Analyzed large-scale datasets using Python and SQL to identify behavioral patterns and support decision-making across business units effectively."
      ]
    }
  ],

  projects: [
    {
      title: "Transformer-Based NLP System for Abstractive Text Summarization",
      description: "Fine-tuned transformer-based models (BERT, GPT-2) using PyTorch on the CNN/DailyMail dataset to generate abstractive summaries in a Generative AI context, improving ROUGE scores over baseline methods.",
      technologies: ["Python", "NLP", "PyTorch", "BERT", "GPT-2", "CNN/DailyMail"],
      liveUrl: "#",
      image: "/enterprise_ai.png"
    },
    {
      title: "Machine Learning Ranking Model Evaluation and Validation Framework",
      description: "Developed ranking validation pipelines using Python and Scikit-learn to evaluate model outputs with ranking-based metrics, enabling accurate comparison of multiple prediction models.",
      technologies: ["Python", "Scikit-learn", "Ranking Metrics", "Statistical Methods"],
      liveUrl: "#",
      image: "/fraud_detection.png"
    }
  ],

  education: [
    {
      degree: "Masters in Data Science",
      institution: "New Jersey Institute of Technology",
      location: "New Jersey, USA",
      duration: "Sep 2023 - Aug 2025"
    },
    {
      degree: "Bachelor of Technology in Electronics and communication Engineering",
      institution: "KL University",
      location: "Andhra Pradesh, India",
      duration: "Jun 2019 - Aug 2023"
    }
  ],

  certifications: [
    {
      name: "IBM Data Science Professional Certificate",
      provider: "Coursera",
      year: ""
    },
    {
      name: "Machine Learning Specialization",
      provider: "Coursera",
      year: ""
    },
    {
      name: "Deep Learning Specialization",
      provider: "Coursera",
      year: ""
    },
    {
      name: "Applied Data Science with Python Specialization",
      provider: "Coursera",
      year: ""
    },
    {
      name: "Natural Language Processing Specialization",
      provider: "Coursera",
      year: ""
    },
    {
      name: "Generative AI with Large Language Models",
      provider: "Coursera",
      year: ""
    }
  ],

  contact: {
    email: "karthikreddy171311@gmail.com",
    phone: "+1 (201) 589-7324",
    linkedin: "https://www.linkedin.com/in/karthik-reddy-68981ab0/",
    location: "Jersey City, NJ"
  }
};

export default portfolioData;

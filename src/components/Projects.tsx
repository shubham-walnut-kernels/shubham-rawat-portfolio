import { ExternalLink } from 'lucide-react';
import { Button } from '@/components/ui/button';

import rossmannVideo from '../../Rossmann vid.mp4';
import creditVideo from '../../credit vid.mp4';
import playstoreVideo from '../../playstore video.mp4';

const dashboardLinks = [
  'https://app.thebricks.com/file/06f11552-8a69-45f6-8980-7bba8890d7bc',
  'https://app.thebricks.com/file/d0f30c7d-9408-4d4a-89e3-93f04734c515',
  'https://app.thebricks.com/file/de3b4daf-4a76-475c-8e65-0d9caff4ef49',
];

const previewVideos = [
  rossmannVideo,
  creditVideo,
  playstoreVideo,
];

const projects = [
  {
    title: 'Retail Sales Forecasting for Rossmann',
    date: 'Nov 2025 - Dec 2025',
    description:
      'Built an end-to-end retail forecasting pipeline on 1M+ records using time-series validation and SHAP explainability. Achieved R² ≈ 0.955, identifying promotions, store type, and seasonal demand drivers.',
    techStack: ['Python', 'Scikit-learn', 'XGBoost', 'Optuna', 'SHAP', 'LightGBM', 'BricksAI', 'Time Series Split'],
    liveUrl: 'https://shubham-walnut-kernels.github.io/Retail_Sales_Regression/',
    imagePosition: 'left' as const,
  },
  {
    title: 'Credit Card Default Prediction',
    date: 'Jan 2026 - Feb 2026',
    description:
      'Built an explainable credit-risk pipeline on ~29K records with a 22% default-class imbalance. Compared Logistic Regression, LightGBM, and Explainable Boosting Machine, using ROC-AUC, PR-AUC, and threshold optimization to improve risk segmentation.',
    techStack: ['Python', 'Logistic Regression', 'LightGBM', 'EBM', 'ROC-AUC', 'PR-AUC', 'Threshold Tuning'],
    liveUrl: 'https://shubham-walnut-kernels.github.io/credit-default-prediction/',
    imagePosition: 'right' as const,
  },
  {
    title: 'Google Play Store App Review Analysis',
    date: 'Sep 2025 - Oct 2025',
    description:
      'Analyzed 10,841 apps across installs, ratings, reviews, pricing, and categories. Developed an interactive dashboard to support market segmentation, user acquisition, and pricing decisions.',
    techStack: ['Python', 'EDA', 'Power BI', 'Pandas', 'NumPy', 'Matplotlib', 'Seaborn', 'KPI', 'Scikit-learn'],
    liveUrl: 'https://shubham-walnut-kernels.github.io/Play-Store-App-Review-Analysis/',
    imagePosition: 'left' as const,
  },
];

const Projects = () => {
  return (
    <section
      id="projects"
      className="py-16 bg-gradient-to-t from-[hsl(42,55%,94%)] via-background to-[hsl(45,60%,95%)] relative overflow-hidden"
    >
      <div className="absolute top-1/3 left-0 w-96 h-96 bg-gradient-radial from-[hsl(45,50%,88%)]/25 to-transparent blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 right-0 w-80 h-80 bg-gradient-radial from-[hsl(38,45%,90%)]/20 to-transparent blur-3xl pointer-events-none" />

      <div className="container-wide">
        <h2 className="text-3xl font-bold text-center text-foreground mb-12">
          Featured Projects
        </h2>

        <div className="space-y-12">
          {projects.map((project, index) => (
            <article
              key={project.title}
              className={`flex flex-col ${
                project.imagePosition === 'right'
                  ? 'md:flex-row-reverse'
                  : 'md:flex-row'
              } gap-8 items-center`}
            >
              {/* Clickable Video Visual */}
              <div className="w-full md:w-2/5 aspect-video rounded-lg border border-border overflow-hidden relative group">
                <a
                  href={dashboardLinks[index]}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="absolute inset-0 z-10"
                />

                <video
                  src={previewVideos[index]}
                  autoPlay
                  loop
                  muted
                  playsInline
                  className="w-full h-full object-cover"
                />

                <div className="absolute inset-0 bg-black/30 opacity-0 group-hover:opacity-100 transition flex items-center justify-center">
                  <span className="text-white font-medium text-sm">
                    Open Interactive Dashboard
                  </span>
                </div>
              </div>

              {/* Content */}
              <div className="w-full md:w-3/5">
                <h3 className="text-xl font-semibold text-foreground mb-1">
                  {project.title}
                </h3>
                <p className="text-xs font-medium text-primary mb-3">{project.date}</p>
                <p className="text-muted-foreground mb-4 leading-relaxed">
                  {project.description}
                </p>

                <div className="flex flex-wrap gap-2 mb-4">
                  {project.techStack.map((tech) => (
                    <span
                      key={tech}
                      className="px-3 py-1 text-xs font-medium rounded-full border border-primary/30 text-primary"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                <Button variant="outline" size="sm" asChild>
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <ExternalLink size={14} className="mr-1.5" />
                    View Project
                  </a>
                </Button>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;

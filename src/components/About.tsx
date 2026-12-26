import { GraduationCap, Calendar, Gamepad2, Brain, Heart } from 'lucide-react';

const education = [
  {
    degree: 'Research Consultant',
    institution: 'WorldQuant',
    year: 'Sep 2026 - Present',
  },
  {
    degree: 'Conditional Consultant',
    institution: 'WorldQuant',
    year: 'Aug 2026',
  },
  {
    degree: 'Financial Research Analyst',
    institution: 'Edify Equity',
    year: 'Apr 2026 - May 2026',
  },
  {
    degree: 'Data Analyst',
    institution: 'Softogrid Solutions Private Limited, Noida',
    year: 'Nov 2025 - Apr 2026',
  },
  {
    degree: 'Master of Computer Applications (MCA), Computer Science - Pursuing',
    institution: 'Indira Gandhi National Open University (IGNOU)',
    year: 'Jul 2026 - Jun 2028 (expected)',
  },
  {
    degree: 'B.Sc. in Statistics',
    institution: 'Shri Guru Ram Rai University, Dehradun',
    year: 'Oct 2021 - Jun 2024',
  },
];

const achievements = [
  { title: 'Consultant Training Completion Certificate', date: 'Sep 2026', issuer: 'WorldQuant' },
  { title: 'Quantitative Finance Starter Level Certificate', date: 'Jul 2026', issuer: 'WorldQuant BRAIN' },
  { title: 'Gold Level in the WorldQuant Challenge', date: 'May 2026', issuer: 'WorldQuant BRAIN' },
];

const interests = [
  { icon: Gamepad2, label: 'Gaming' },
  { icon: Brain, label: 'Chess' },
  { icon: Heart, label: 'Social Work' },
];

const About = () => {
  return (
    <section id="about" className="py-20 bg-gradient-to-br from-[hsl(45,60%,96%)] via-[hsl(42,50%,94%)] to-[hsl(38,45%,93%)] relative overflow-hidden">
      <div className="absolute top-10 right-10 w-72 h-72 bg-gradient-radial from-[hsl(45,55%,88%)]/30 to-transparent blur-3xl pointer-events-none" />
      <div className="absolute bottom-10 left-10 w-64 h-64 bg-gradient-radial from-[hsl(42,50%,90%)]/25 to-transparent blur-3xl pointer-events-none" />
      <div className="container-wide">
        <h2 className="section-title">About Me</h2>
        
        <div className="grid lg:grid-cols-3 gap-12 mt-10">
          {/* Bio */}
          <div className="lg:col-span-2 space-y-5">
            <p className="text-lg text-muted-foreground leading-relaxed">
              I'm a Research Consultant at WorldQuant and a data analyst with a strong foundation in statistics, applied machine learning, and quantitative research. I focus on the full analytics lifecycle, from data extraction and exploration to statistical validation, predictive modeling, and visualization.
            </p>
            <p className="text-lg text-muted-foreground leading-relaxed">
              I use Python, SQL, Excel, Power BI, and Tableau to build interpretable data solutions, combining rigorous statistical testing with forecasting, risk classification, and decision-ready KPI dashboards.
            </p>
            <p className="text-lg text-muted-foreground leading-relaxed">
              I am pursuing a Master of Computer Applications in Computer Science at IGNOU, with coursework in algorithms, AI, machine learning, data warehousing, and Python programming.
            </p>

            {/* Professional Experience */}
            <div className="pt-4 space-y-4">
              <h3 className="text-lg font-semibold text-foreground mb-3">Professional Experience</h3>
              <div>
                <h4 className="font-medium text-foreground">WorldQuant | Research Consultant</h4>
                <p className="text-muted-foreground leading-relaxed mt-1">
                  Research and evaluate quantitative alpha ideas on WorldQuant BRAIN using systematic simulation and data-driven analysis. Progressed from Conditional Consultant to Research Consultant and completed foundational consultant training.
                </p>
                <p className="text-muted-foreground leading-relaxed mt-2">
                  Experimented with 3,000+ alpha simulations in a day, using the results to refine research ideas.
                </p>
              </div>
              <div>
                <h4 className="font-medium text-foreground">Edify Equity | Financial Research Analyst</h4>
                <p className="text-sm text-muted-foreground mt-1">Apr 2026 - May 2026</p>
              </div>
              <div>
                <h4 className="font-medium text-foreground">Softogrid Solutions Private Limited | Data Analyst</h4>
                <p className="text-muted-foreground leading-relaxed mt-1">
                  Developed an end-to-end retail sales forecasting pipeline using over 1 million records. Applied feature engineering, time-series validation, XGBoost, LightGBM, Optuna, and SHAP to identify demand drivers and support operational planning; the forecasting model achieved R² ≈ 0.955.
                </p>
              </div>
            </div>

            {/* Certifications and Achievements */}
            <div className="pt-4">
              <h3 className="text-lg font-semibold text-foreground mb-3">Certifications &amp; Achievements</h3>
              <ul className="space-y-3">
                {achievements.map((achievement) => (
                  <li key={achievement.title} className="flex items-start gap-3">
                    <span className="w-2 h-2 mt-2 rounded-full shrink-0 bg-primary" />
                    <div>
                      <p className="font-medium text-foreground">{achievement.title}</p>
                      <p className="text-sm text-muted-foreground">{achievement.issuer} · {achievement.date}</p>
                    </div>
                  </li>
                ))}
              </ul>
            </div>

            {/* Languages & Interests */}
            <div className="pt-6 flex flex-wrap gap-6">
              <div>
                <span className="text-sm text-muted-foreground">Languages:</span>
                <span className="ml-2 text-foreground font-medium">English, Hindi</span>
              </div>
              <div className="flex flex-wrap items-center gap-3">
                <span className="text-sm text-muted-foreground">Interests:</span>
                {interests.map((interest) => (
                  <span
                    key={interest.label}
                    className="inline-flex items-center gap-1.5 text-sm text-muted-foreground"
                  >
                    <interest.icon size={14} className="text-primary" />
                    {interest.label}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Education Timeline */}
          <div className="bg-card rounded-xl border border-border p-6 shadow-soft">
            <h3 className="flex items-center gap-2 text-lg font-semibold text-foreground mb-6">
              <GraduationCap size={20} className="text-primary" />
              Experience & Education
            </h3>
            
            <div className="space-y-6">
              {education.map((edu, index) => (
                <div key={index} className="relative pl-6 border-l-2 border-primary/30 last:border-l-transparent">
                  <div className="absolute -left-[9px] top-0 w-4 h-4 rounded-full bg-primary/20 border-2 border-primary" />
                  <h4 className="font-medium text-foreground leading-snug">
                    {edu.degree}
                  </h4>
                  <p className="text-sm text-muted-foreground mt-1">
                    {edu.institution}
                  </p>
                  {edu.year && (
                    <span className="inline-flex items-center gap-1 text-xs text-primary mt-2">
                      <Calendar size={12} />
                      {edu.year}
                    </span>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;

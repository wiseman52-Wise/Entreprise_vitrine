import { useState } from "react";
import { ExternalLink, Github } from "lucide-react";

export function ProjectsPage() {
  const [filter, setFilter] = useState("all");

  const projects = [
    {
      title: "Wallan la technologie qui veille sur vous",
      description: "Application Mobile d'aide aux personnes atteintes des maladies croniques comme: le rhumatisme, l'épilepsie et l'asthme",
      image: "src/assets/images/logo.jpeg",
      status: "En développement",
      category: "mobile + bracelet connecte",
      technologies: ["Flutter", "PostgreSQL", "TensorFlow Lite"],
      liveUrl: "#",
      githubUrl: "#",
    },
    {
      title: "Plateforme E-Commerce",
      description: "Une marketplace complète avec gestion d'inventaire en temps réel, intégration de paiement et tableau de bord administrateur.",
      image: "https://images.unsplash.com/photo-1557821552-17105176677c?w=600&h=400&fit=crop",
      status: "En ligne",
      category: "web",
      technologies: ["React", "Node.js", "MongoDB", "Stripe"],
      liveUrl: "#",
      githubUrl: "#",
    },
    {
      title: "Application de gestion de tâches",
      description: "Outil de productivité multiplateforme avec collaboration en temps réel, suivi des tâches et gestion d'équipe.",
      image: "https://images.unsplash.com/photo-1484480974693-6ca0a78fb36b?w=600&h=400&fit=crop",
      status: "En développement",
      category: "mobile",
      technologies: ["React Native", "Firebase", "Redux"],
      liveUrl: "#",
      githubUrl: "#",
    },
    {
      title: "Chatbot IA",
      description: "IA conversationnelle pour le support client avec traitement du langage naturel et analyse de sentiments.",
      image: "https://images.unsplash.com/photo-1531746790731-6c087fecd65a?w=600&h=400&fit=crop",
      status: "Bêta",
      category: "ai",
      technologies: ["Python", "TensorFlow", "FastAPI", "React"],
      liveUrl: "#",
      githubUrl: "#",
    },
    {
      title: "Tableau de bord analytique",
      description: "Plateforme de visualisation de données en temps réel avec widgets personnalisables et reporting complet.",
      image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=600&h=400&fit=crop",
      status: "En ligne",
      category: "web",
      technologies: ["Vue.js", "D3.js", "PostgreSQL"],
      liveUrl: "#",
      githubUrl: "#",
    },
    {
      title: "Application de fitness",
      description: "Application mobile pour suivre les entraînements, la nutrition et les métriques de santé avec recommandations IA.",
      image: "https://images.unsplash.com/photo-1526506118085-60ce8714f8c5?w=600&h=400&fit=crop",
      status: "En ligne",
      category: "mobile",
      technologies: ["Flutter", "Firebase", "TensorFlow Lite"],
      liveUrl: "#",
      githubUrl: "#",
    },
    {
      title: "Moteur de recommandation de contenu",
      description: "Système d'apprentissage automatique qui fournit des recommandations de contenu personnalisées basées sur le comportement des utilisateurs.",
      image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=600&h=400&fit=crop",
      status: "En développement",
      category: "ai",
      technologies: ["Python", "Scikit-learn", "Redis", "Docker"],
      liveUrl: "#",
      githubUrl: "#",
    },
  ];

  const categories = [
    { value: "all", label: "Tous les projets" },
    { value: "web", label: "Web" },
    { value: "mobile", label: "Mobile" },
    { value: "ai", label: "IA" },
  ];

  const filteredProjects = filter === "all"
    ? projects
    : projects.filter(p => p.category === filter);

  const getStatusColor = (status: string) => {
    switch (status) {
      case "En ligne":
        return "bg-green-100 text-green-700";
      case "Bêta":
        return "bg-sky-100 text-sky-700";
      case "En développement":
        return "bg-sky-100 text-sky-500";
      default:
        return "bg-gray-100 text-gray-700";
    }
  };

  return (
    <div>
      <section className="py-24 bg-gradient-to-br from-sky-50 via-white to-sky-50">
        <div className="max-w-[1200px] mx-auto px-6 lg:px-[120px]">
          <div className="text-center max-w-3xl mx-auto">
            <h1 className="text-5xl font-bold text-gray-900 mb-6">Nos projets</h1>
            <p className="text-xl text-gray-600">
              Explorez les solutions innovantes que nous avons construites pour nos clients et pour nous-mêmes
            </p>
          </div>
        </div>
      </section>

      <section className="py-12 bg-white border-b border-sky-100">
        <div className="max-w-[1200px] mx-auto px-6 lg:px-[120px]">
          <div className="flex flex-wrap justify-center gap-4">
            {categories.map((cat) => (
              <button
                key={cat.value}
                onClick={() => setFilter(cat.value)}
                className={`px-6 py-3 rounded-lg transition-all ${filter === cat.value
                  ? "bg-sky-600 text-white shadow-lg"
                  : "bg-sky-50/40 text-sky-500 hover:bg-sky-100"
                  }`}
              >
                {cat.label}
              </button>
            ))}
          </div>
        </div>
      </section>

      <section className="py-24 bg-white">
        <div className="max-w-[1200px] mx-auto px-6 lg:px-[120px]">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredProjects.map((project, index) => (
              <div
                key={index}
                className="rounded-2xl bg-white overflow-hidden shadow-lg hover:shadow-2xl transition-all group border border-sky-100"
              >
                <div className="aspect-video overflow-hidden relative">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  <div className="absolute top-4 right-4">
                    <span className={`px-3 py-1 rounded-full text-sm ${getStatusColor(project.status)}`}>
                      {project.status}
                    </span>
                  </div>
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-semibold text-gray-900 mb-3">{project.title}</h3>
                  <p className="text-gray-600 mb-4">{project.description}</p>
                  <div className="flex flex-wrap gap-2 mb-6">
                    {project.technologies.map((tech, idx) => (
                      <span
                        key={idx}
                        className="px-3 py-1 rounded-full bg-sky-50/40 text-sky-500 text-xs"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                  <div className="flex gap-4">
                    <a
                      href={project.liveUrl}
                      className="flex items-center gap-2 text-sky-500 hover:text-sky-500 transition-colors"
                    >
                      <ExternalLink size={18} />
                      <span className="text-sm">Démo en direct</span>
                    </a>
                    <a
                      href={project.githubUrl}
                      className="flex items-center gap-2 text-sky-500 hover:text-sky-500 transition-colors"
                    >
                      <Github size={18} />
                      <span className="text-sm">Code</span>
                    </a>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

import { useState } from "react";
import { Play, Calendar, Clock } from "lucide-react";

export function VlogPage() {
  const [selectedCategory, setSelectedCategory] = useState("all");

  const vlogs = [
    {
      title: "Notre voyage commence - Lancement de TechStartup",
      thumbnail: "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=600&h=400&fit=crop",
      duration: "5:32",
      date: "1er mai 2026",
      category: "parcours",
      description: "Regardez-nous partager l'histoire de la naissance de TechStartup et notre vision pour l'avenir.",
    },
    {
      title: "Construire notre première application web",
      thumbnail: "https://images.unsplash.com/photo-1542744173-8e7e53415bb0?w=600&h=400&fit=crop",
      duration: "8:15",
      date: "28 avril 2026",
      category: "tutoriel",
      description: "Un aperçu des coulisses du développement de notre première application web majeure à partir de zéro.",
    },
    {
      title: "Tutoriel d'intégration IA - Pour débuter",
      thumbnail: "https://images.unsplash.com/photo-1485827404703-89b55fcc595e?w=600&h=400&fit=crop",
      duration: "12:04",
      date: "25 avril 2026",
      category: "tutoriel",
      description: "Apprenez comment nous intégrons des capacités d'IA dans nos applications avec des exemples pratiques.",
    },
    {
      title: "Une journée dans la vie d'un développeur startup",
      thumbnail: "https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=600&h=400&fit=crop",
      duration: "6:47",
      date: "22 avril 2026",
      category: "lifestyle",
      description: "Suivez-nous à travers une journée typique de codage, de réunions et de résolution de problèmes chez TechStartup.",
    },
    {
      title: "Meilleures pratiques React en 2026",
      thumbnail: "https://images.unsplash.com/photo-1633356122544-f134324a6cee?w=600&h=400&fit=crop",
      duration: "10:23",
      date: "19 avril 2026",
      category: "tutoriel",
      description: "Guide complet des modèles de développement React modernes et des meilleures pratiques.",
    },
    {
      title: "Notre premier projet client - Leçons apprises",
      thumbnail: "https://images.unsplash.com/photo-1556761175-b413da4baf72?w=600&h=400&fit=crop",
      duration: "7:56",
      date: "16 avril 2026",
      category: "parcours",
      description: "Réflexions sur la réalisation de notre premier projet client et leçons précieuses apprises en chemin.",
    },
    {
      title: "Workflow de développement d'applications mobiles",
      thumbnail: "https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?w=600&h=400&fit=crop",
      duration: "9:18",
      date: "13 avril 2026",
      category: "tutoriel",
      description: "Plongée approfondie dans notre processus de développement d'applications mobiles avec React Native et Flutter.",
    },
    {
      title: "Conseils de collaboration d'équipe pour le travail à distance",
      thumbnail: "https://images.unsplash.com/photo-1531482615713-2afd69097998?w=600&h=400&fit=crop",
      duration: "5:44",
      date: "10 avril 2026",
      category: "lifestyle",
      description: "Comment nous restons productifs et connectés en tant qu'équipe de développement à distance.",
    },
    {
      title: "Construire un modèle d'apprentissage automatique de zéro",
      thumbnail: "https://images.unsplash.com/photo-1555949963-aa79dcee981c?w=600&h=400&fit=crop",
      duration: "14:32",
      date: "7 avril 2026",
      category: "tutoriel",
      description: "Tutoriel complet de création et d'entraînement d'un modèle d'apprentissage automatique pour une utilisation réelle.",
    },
  ];

  const categories = [
    { value: "all", label: "Toutes les vidéos" },
    { value: "tutoriel", label: "Tutoriels" },
    { value: "parcours", label: "Notre parcours" },
    { value: "lifestyle", label: "Lifestyle" },
  ];

  const filteredVlogs = selectedCategory === "all"
    ? vlogs
    : vlogs.filter(vlog => vlog.category === selectedCategory);

  return (
    <div>
      <section className="py-24 bg-gradient-to-br from-sky-50 via-white to-sky-50">
        <div className="max-w-[1200px] mx-auto px-6 lg:px-[120px]">
          <div className="text-center max-w-3xl mx-auto">
            <h1 className="text-5xl font-bold text-gray-900 mb-6">Notre vlog</h1>
            <p className="text-xl text-gray-600">
              Suivez notre parcours, apprenez de nos expériences et obtenez des aperçus de notre processus de développement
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
                onClick={() => setSelectedCategory(cat.value)}
                className={`px-6 py-3 rounded-lg transition-all ${
                  selectedCategory === cat.value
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
            {filteredVlogs.map((vlog, index) => (
              <div
                key={index}
                className="rounded-2xl overflow-hidden bg-white shadow-lg hover:shadow-2xl transition-all group cursor-pointer border border-sky-100"
              >
                <div className="relative aspect-video overflow-hidden">
                  <img
                    src={vlog.thumbnail}
                    alt={vlog.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  <div className="absolute inset-0 bg-black/20 group-hover:bg-black/30 transition-colors" />
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="w-16 h-16 rounded-full bg-white/90 flex items-center justify-center group-hover:scale-110 transition-transform">
                      <Play size={24} className="text-sky-500 ml-1" fill="currentColor" />
                    </div>
                  </div>
                  <div className="absolute bottom-3 right-3 px-2 py-1 rounded bg-black/70 text-white text-sm flex items-center gap-1">
                    <Clock size={14} />
                    {vlog.duration}
                  </div>
                </div>
                <div className="p-6">
                  <div className="flex items-center gap-2 text-gray-500 text-sm mb-3">
                    <Calendar size={16} />
                    <span>{vlog.date}</span>
                  </div>
                  <h3 className="text-xl font-semibold text-gray-900 mb-2 group-hover:text-sky-500 transition-colors">
                    {vlog.title}
                  </h3>
                  <p className="text-gray-600 text-sm">{vlog.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-24 bg-gradient-to-br from-sky-50 to-white">
        <div className="max-w-[1200px] mx-auto px-6 lg:px-[120px] text-center">
          <h2 className="text-3xl font-bold text-gray-900 mb-6">Abonnez-vous à notre chaîne</h2>
          <p className="text-xl text-gray-600 mb-8 max-w-2xl mx-auto">
            Ne manquez pas nos dernières vidéos ! Abonnez-vous pour être notifié lorsque nous publions du nouveau contenu sur le développement, les tutoriels et notre parcours de startup.
          </p>
          <button className="px-8 py-4 rounded-lg bg-sky-600 text-white hover:bg-sky-500 transition-colors">
            S'abonner maintenant
          </button>
        </div>
      </section>
    </div>
  );
}

import { Code, Smartphone, Brain, Database, Cloud, Shield, Palette, Zap, LineChart, Network, Globe, Laptop, Facebook, Megaphone } from "lucide-react";

export function ServicesPage() {
  const services = [
    {
      icon: <Code size={40} />,
      title: "Développement Web",
      description: "Applications web personnalisées construites avec des frameworks modernes.Nous créons des solutions réactives, rapides et évolutives.",
      features: ["Design responsive", "Applications web progressives", "Solutions e-commerce", "Intégration CMS"],
    },
    {
      icon: <Smartphone size={40} />,
      title: "Développement d'applications mobiles",
      description: "Applications mobiles natives et multiplateformes pour iOS et Android utilisant React Native, Flutter et Swift.",
      features: ["Développement iOS", "Développement Android", "Applications multiplateformes", "Déploiement sur les stores"],
    },
    {
      icon: <Database size={40} />,
      title: "Conception des bases de données ",
      description: "Conception et optimisation de bases de données robustes, sécurisées et évolutives adaptées aux besoins de vos applications.",
      features: ["Modélisation et architecture des données sur mesure", "Conception de bases relationnelles performantes (SQL)", "Optimisation des performances", "Sécurisation et gestion des accès aux données"],
    },
    {
      icon: <Network size={40} />,
      title: "Conception des reseaux LAN",
      description: "Conception et mise en place de réseaux locaux sécurisés et performants",
      features: ["Architecture de réseaux LAN sur mesure", "Configuration des équipements (switchs, routeurs)", "Sécurisation du réseau et gestion des accès", "Maintenance et supervision du réseau"],
    },
    {
      icon: <Palette size={40} />,
      title: "Création des logos et cartes d'evenements",
      description: "Création des visuels attrayants pour les réseaux sociaux, les sites web et les supports imprimés.",
      features: ["Design de logos sur mesure", "Cartes d'invitation", "Identité visuelle événementielle", "Supports imprimables et digitaux"],
    },
    {
      icon: <Globe size={40} />,
      title: "Procedure Campus France",
      description: "Accompagnement complet dans les démarches Campus France pour les études en France, de la création du dossier jusqu’à l’obtention du visa étudiant.",
      features: ["Création et optimisation du dossier Campus France", "Conseils et préparation aux entretiens", "Assistance pour les entretiens Campus France", "Aide à la préparation du visa étudiant"],
    },
    {
      icon: <Laptop size={40} />,
      title: "Formation en informatique de base",
      description: " Former les eleves,étudiants et professionnels dans les outils informatiques de base.",
      features: ["Initiation à Microsoft Word", " Initiation à Microsoft Excel", " Initiation à Microsoft PowerPoint", "Utilisation des outils bureautiques essentiels"],
    },
    {
      icon: <Megaphone size={40} />,
      title: "Gestion des pages Facebook",
      description: "Gestion et optimisation de vos pages Facebook pour améliorer votre visibilité, votre engagement et votre présence en ligne.",
      features: ["Création et optimisation de la page", "Publication de contenus réguliers", "Gestion des commentaires et messages", "Analyse des performances et statistiques"],
    },
    {
      icon: <LineChart size={40} />,
      title: "Installation des logicielles",
      description: "Installation, configuration et mise à jour de logiciels essentiels pour assurer un environnement de travail performant et sécurisé.",
      features: ["Installation de logiciels bureautiques et professionnels", "Configuration et activation des outils", "Mises à jour et maintenance", "Optimisation des performances système"],
    },
  ];

  return (
    <div>
      <section className="py-24 bg-gradient-to-br from-sky-50 via-white to-sky-50">
        <div className="max-w-[1200px] mx-auto px-6 lg:px-[120px]">
          <div className="text-center max-w-3xl mx-auto">
            <h1 className="text-5xl font-bold text-gray-900 mb-6">Nos services</h1>
            <p className="text-xl text-gray-600">
              Des solutions technologiques complètes adaptées à vos besoins uniques
            </p>
          </div>
        </div>
      </section>

      <section className="py-24 bg-white">
        <div className="max-w-[1200px] mx-auto px-6 lg:px-[120px]">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service, index) => (
              <div
                key={index}
                className="p-8 rounded-2xl bg-white border border-sky-100 hover:border-sky-200 hover:shadow-2xl transition-all group"
              >
                <div className="w-20 h-20 rounded-xl bg-gradient-to-br from-sky-600 to-sky-300 flex items-center justify-center text-white mb-6 group-hover:scale-110 transition-transform">
                  {service.icon}
                </div>
                <h3 className="text-2xl font-semibold text-gray-900 mb-4">{service.title}</h3>
                <p className="text-gray-600 mb-6">{service.description}</p>
                <div className="space-y-2">
                  {service.features.map((feature, idx) => (
                    <div key={idx} className="flex items-center gap-2 text-gray-700">
                      <div className="w-1.5 h-1.5 rounded-full bg-sky-600" />
                      <span className="text-sm">{feature}</span>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-24 bg-gradient-to-br from-sky-600 to-sky-300 text-white">
        <div className="max-w-[1200px] mx-auto px-6 lg:px-[120px]">
          <div className="text-center max-w-3xl mx-auto">
            <h2 className="text-4xl font-bold mb-6">Prêt à commencer ?</h2>
            <p className="text-xl text-sky-100 mb-8">
              Discutons de la façon dont nous pouvons donner vie à votre projet avec nos services complets.
            </p>
            <a
              href="/contact"
              className="inline-block px-8 py-4 rounded-lg bg-white text-sky-500 hover:bg-sky-50 transition-colors"
            >
              Contactez-nous aujourd'hui
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}

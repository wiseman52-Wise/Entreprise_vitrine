import { Code, Smartphone, Brain, Database, Cloud, Shield, Palette, Zap, LineChart } from "lucide-react";

export function ServicesPage() {
  const services = [
    {
      icon: <Code size={40} />,
      title: "Développement Web",
      description: "Applications web personnalisées construites avec des frameworks modernes comme React, Next.js et Vue. Nous créons des solutions réactives, rapides et évolutives.",
      features: ["Design responsive", "Applications web progressives", "Solutions e-commerce", "Intégration CMS"],
    },
    {
      icon: <Smartphone size={40} />,
      title: "Développement d'applications mobiles",
      description: "Applications mobiles natives et multiplateformes pour iOS et Android utilisant React Native, Flutter et Swift.",
      features: ["Développement iOS", "Développement Android", "Applications multiplateformes", "Déploiement sur les stores"],
    },
    {
      icon: <Brain size={40} />,
      title: "IA et apprentissage automatique",
      description: "Solutions intelligentes alimentées par l'intelligence artificielle et les algorithmes d'apprentissage automatique pour automatiser et optimiser vos processus.",
      features: ["Traitement du langage naturel", "Vision par ordinateur", "Analyse prédictive", "Développement de chatbots"],
    },
    {
      icon: <Database size={40} />,
      title: "Développement Backend",
      description: "Systèmes backend robustes et évolutifs avec API RESTful, GraphQL et architecture microservices.",
      features: ["Développement d'API", "Conception de bases de données", "Architecture serveur", "Intégration de systèmes"],
    },
    {
      icon: <Cloud size={40} />,
      title: "Solutions Cloud",
      description: "Configuration et gestion d'infrastructure cloud sur AWS, Google Cloud et Azure pour des applications évolutives et fiables.",
      features: ["Migration cloud", "Services DevOps", "Pipeline CI/CD", "Infrastructure as Code"],
    },
    {
      icon: <Shield size={40} />,
      title: "Cybersécurité",
      description: "Audits de sécurité, évaluations de vulnérabilité et mise en œuvre des meilleures pratiques pour protéger vos applications.",
      features: ["Audits de sécurité", "Tests d'intrusion", "Chiffrement des données", "Solutions de conformité"],
    },
    {
      icon: <Palette size={40} />,
      title: "Design UI/UX",
      description: "Interfaces utilisateur belles et intuitives conçues pour offrir des expériences utilisateur exceptionnelles sur tous les appareils.",
      features: ["Recherche utilisateur", "Wireframing", "Prototypage", "Design systems"],
    },
    {
      icon: <Zap size={40} />,
      title: "Optimisation des performances",
      description: "Accélérez vos applications avec des audits de performance, l'optimisation du code et la mise en œuvre des meilleures pratiques.",
      features: ["Optimisation de la vitesse", "Refactoring de code", "Amélioration SEO", "Réduction du temps de chargement"],
    },
    {
      icon: <LineChart size={40} />,
      title: "Analyses et insights",
      description: "Solutions d'analyse de données pour vous aider à comprendre le comportement des utilisateurs et à prendre des décisions basées sur les données.",
      features: ["Tableaux de bord personnalisés", "Analyse utilisateur", "Tests A/B", "Outils de reporting"],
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

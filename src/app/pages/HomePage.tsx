import { Link } from "react-router";
import { ArrowRight, Code, Smartphone, Brain, Zap, Users, Rocket, Network, Laptop, Palette, Megaphone } from "lucide-react";

export function HomePage() {
  const services = [
    {
      icon: <Code size={32} />,
      title: "Développement Web",
      description: "Sites web modernes et réactifs construits avec des technologies de pointe",
    },
    {
      icon: <Smartphone size={32} />,
      title: "Applications Mobiles",
      description: "Applications mobiles natives et multiplateformes",
    },
    {
      icon: <Network size={32} />,
      title: "Conceptions des réseaux ",
      description: "Conception des réseaux des bureaux et des domiciles",
    },
    {
      icon: <Laptop size={32} />,
      title: "Formation en Informatique de base(Word, Excel) ",
      description: "Former les étudiants/professionnels dans les outils informatiques de base. ",
    },
    {
      icon: <Palette size={32} />,
      title: "Création des Logos, Visuels et Flyer ",
      description: "Créer des visuels attrayants pour les réseaux sociaux, les sites web et les supports imprimés. ",
    },
    {
      icon: <Megaphone size={32} />,
      title: "Gestion des pages Facebook, Instagramme, Tiktok, Youtube ",
      description: "Accroitre la visibilité et l'engagement de votre entreprise sur les réseaux sociaux. ",
    },
  ];

  const projects = [
    {
      title: "Plateforme E-Commerce",
      description: "Marketplace complète avec inventaire en temps réel",
      status: "En ligne",
      image: "https://images.unsplash.com/photo-1557821552-17105176677c?w=600&h=400&fit=crop",
    },
    {
      title: "Application de Gestion de Tâches",
      description: "Outil de productivité multiplateforme",
      status: "En développement",
      image: "https://images.unsplash.com/photo-1484480974693-6ca0a78fb36b?w=600&h=400&fit=crop",
    },
    {
      title: "Chatbot IA",
      description: "IA conversationnelle pour le support client",
      status: "Bêta",
      image: "https://images.unsplash.com/photo-1531746790731-6c087fecd65a?w=600&h=400&fit=crop",
    },
  ];

  const vlogs = [
    {
      title: "Notre voyage commence",
      thumbnail: "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=400&h=250&fit=crop",
      duration: "5:32",
    },
    {
      title: "Construire notre première app",
      thumbnail: "https://images.unsplash.com/photo-1542744173-8e7e53415bb0?w=400&h=250&fit=crop",
      duration: "8:15",
    },
    {
      title: "Tutoriel d'intégration IA",
      thumbnail: "https://images.unsplash.com/photo-1485827404703-89b55fcc595e?w=400&h=250&fit=crop",
      duration: "12:04",
    },
  ];

  return (
    <div>
      <section className="relative overflow-hidden bg-gradient-to-br from-sky-50 via-white to-sky-50">
        <div className="max-w-[1200px] mx-auto px-6 lg:px-[120px] py-24 lg:py-32">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-sky-100 text-sky-500 mb-6">
                <Zap size={16} />
                <span>Construire l'avenir</span>
              </div>
              <h1 className="text-5xl lg:text-6xl font-bold text-gray-900 mb-6">
                Solutions innovantes pour demain
              </h1>
              <p className="text-xl text-gray-600 mb-8">
                Nous sommes une équipe de développeurs passionnés créant des solutions web, mobiles et IA de pointe qui font la différence.
              </p>
              <div className="flex flex-wrap gap-4">
                <Link
                  to="/projects"
                  className="px-8 py-4 rounded-lg bg-sky-600 text-white hover:bg-sky-500 transition-colors flex items-center gap-2"
                >
                  Voir nos réalisations
                  <ArrowRight size={20} />
                </Link>
                <Link
                  to="/contact"
                  className="px-8 py-4 rounded-lg bg-sky-100 text-sky-500 hover:bg-sky-200 transition-colors"
                >
                  Nous contacter
                </Link>
              </div>
            </div>
            <div className="relative">
              <div className="aspect-square rounded-2xl bg-gradient-to-br from-sky-600 to-sky-300 p-1">
                <div className="w-full h-full rounded-xl bg-white flex items-center justify-center">
                  <img
                    src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=600&h=600&fit=crop"
                    alt="Collaboration d'équipe"
                    className="w-full h-full object-cover rounded-xl"
                  />
                </div>
              </div>
              <div className="absolute -top-6 -right-6 w-24 h-24 rounded-full bg-sky-200 blur-2xl opacity-60" />
              <div className="absolute -bottom-6 -left-6 w-32 h-32 rounded-full bg-sky-300 blur-2xl opacity-60" />
            </div>
          </div>
        </div>
      </section>

      <section className="py-24 bg-white">
        <div className="max-w-[1200px] mx-auto px-6 lg:px-[120px]">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Nos services</h2>
            <p className="text-xl text-gray-600">
              Des solutions complètes adaptées à vos besoins
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {services.map((service, index) => (
              <div
                key={index}
                className="p-8 rounded-xl bg-white border border-sky-100 hover:border-sky-200 hover:shadow-xl transition-all group"
              >
                <div className="w-16 h-16 rounded-lg bg-gradient-to-br from-sky-600 to-sky-300 flex items-center justify-center text-white mb-6 group-hover:scale-110 transition-transform">
                  {service.icon}
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-3">{service.title}</h3>
                <p className="text-gray-600">{service.description}</p>
              </div>
            ))}
          </div>
          <div className="text-center mt-12">
            <Link
              to="/services"
              className="inline-flex items-center gap-2 text-sky-500 hover:text-sky-500"
            >
              Découvrir tous nos services
              <ArrowRight size={20} />
            </Link>
          </div>
        </div>
      </section>

      <section className="py-24 bg-gradient-to-br from-sky-50 to-white">
        <div className="max-w-[1200px] mx-auto px-6 lg:px-[120px]">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Projets en vedette</h2>
            <p className="text-xl text-gray-600">
              Découvrez ce que nous avons construit
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {projects.map((project, index) => (
              <div
                key={index}
                className="rounded-xl bg-white overflow-hidden shadow-lg hover:shadow-2xl transition-shadow group"
              >
                <div className="aspect-video overflow-hidden">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                </div>
                <div className="p-6">
                  <div className="inline-block px-3 py-1 rounded-full bg-sky-100 text-sky-500 text-sm mb-3">
                    {project.status}
                  </div>
                  <h3 className="text-xl font-semibold text-gray-900 mb-2">{project.title}</h3>
                  <p className="text-gray-600">{project.description}</p>
                </div>
              </div>
            ))}
          </div>
          <div className="text-center mt-12">
            <Link
              to="/projects"
              className="inline-flex items-center gap-2 px-8 py-4 rounded-lg bg-sky-600 text-white hover:bg-sky-50/400 transition-colors"
            >
              Voir tous les projets
              <ArrowRight size={20} />
            </Link>
          </div>
        </div>
      </section>

      <section className="py-24 bg-white">
        <div className="max-w-[1200px] mx-auto px-6 lg:px-[120px]">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Derniers vlogs</h2>
            <p className="text-xl text-gray-600">
              Suivez notre parcours et apprenez de nos expériences
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {vlogs.map((vlog, index) => (
              <div
                key={index}
                className="rounded-xl overflow-hidden bg-white shadow-lg hover:shadow-2xl transition-shadow group cursor-pointer"
              >
                <div className="relative aspect-video overflow-hidden">
                  <img
                    src={vlog.thumbnail}
                    alt={vlog.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  <div className="absolute inset-0 bg-black/20 group-hover:bg-black/30 transition-colors" />
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="w-16 h-16 rounded-full bg-white/90 flex items-center justify-center">
                      <div className="w-0 h-0 border-l-[12px] border-l-sky-500 border-t-[8px] border-t-transparent border-b-[8px] border-b-transparent ml-1" />
                    </div>
                  </div>
                  <div className="absolute bottom-3 right-3 px-2 py-1 rounded bg-black/70 text-white text-sm">
                    {vlog.duration}
                  </div>
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-semibold text-gray-900">{vlog.title}</h3>
                </div>
              </div>
            ))}
          </div>
          <div className="text-center mt-12">
            <Link
              to="/vlog"
              className="inline-flex items-center gap-2 text-sky-500 hover:text-sky-500"
            >
              Voir tous les vlogs
              <ArrowRight size={20} />
            </Link>
          </div>
        </div>
      </section>

      <section className="py-24 bg-gradient-to-br from-sky-600 to-sky-300 text-white">
        <div className="max-w-[1200px] mx-auto px-6 lg:px-[120px] text-center">
          <div className="max-w-3xl mx-auto">
            <div className="inline-flex items-center gap-2 mb-6">
              <Rocket size={32} />
            </div>
            <h2 className="text-4xl font-bold mb-6">Prêt à démarrer votre projet ?</h2>
            <p className="text-xl text-sky-100 mb-8">
              Travaillons ensemble pour donner vie à vos idées. Contactez-nous dès aujourd'hui !
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <Link
                to="/contact"
                className="px-8 py-4 rounded-lg bg-white text-sky-500 hover:bg-sky-50 transition-colors flex items-center gap-2"
              >
                Nous contacter
                <ArrowRight size={20} />
              </Link>
              <Link
                to="/about"
                className="px-8 py-4 rounded-lg bg-sky-500 text-white hover:bg-sky-700 transition-colors"
              >
                En savoir plus sur nous
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

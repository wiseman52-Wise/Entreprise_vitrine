import { Users, Target, Eye, Award } from "lucide-react";

export function AboutPage() {
  const team = [
    {
      name: "Alex Chen",
      role: "Développeur Full Stack",
      image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=300&h=300&fit=crop",
      bio: "Passionné par la création d'applications web évolutives",
    },
    {
      name: "Sarah Kim",
      role: "Développeuse Mobile",
      image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=300&h=300&fit=crop",
      bio: "Experte en développement React Native et Flutter",
    },
    {
      name: "Marcus Johnson",
      role: "Ingénieur IA",
      image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=300&h=300&fit=crop",
      bio: "Passionné d'apprentissage automatique et data scientist",
    },
    {
      name: "Emma Rodriguez",
      role: "Designer UI/UX",
      image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=300&h=300&fit=crop",
      bio: "Création d'expériences utilisateur belles et intuitives",
    },
  ];

  const values = [
    {
      icon: <Target size={32} />,
      title: "Innovation d'abord",
      description: "Nous repoussons constamment les limites et explorons de nouvelles technologies pour offrir des solutions de pointe.",
    },
    {
      icon: <Users size={32} />,
      title: "Collaboration",
      description: "Travailler ensemble en équipe et avec nos clients pour obtenir les meilleurs résultats possibles.",
    },
    {
      icon: <Award size={32} />,
      title: "Qualité",
      description: "Nous maintenons les normes les plus élevées en matière de qualité de code, de design et d'expérience utilisateur.",
    },
    {
      icon: <Eye size={32} />,
      title: "Transparence",
      description: "Communication ouverte et retours honnêtes tout au long de chaque projet.",
    },
  ];

  return (
    <div>
      <section className="py-24 bg-gradient-to-br from-sky-50 via-white to-sky-50">
        <div className="max-w-[1200px] mx-auto px-6 lg:px-[120px]">
          <div className="text-center max-w-3xl mx-auto">
            <h1 className="text-5xl font-bold text-gray-900 mb-6">À propos de TechStartup</h1>
            <p className="text-xl text-gray-600">
              Nous sommes un groupe passionné de jeunes développeurs avec la mission de créer des solutions technologiques innovantes qui ont un impact réel.
            </p>
          </div>
        </div>
      </section>

      <section className="py-24 bg-white">
        <div className="max-w-[1200px] mx-auto px-6 lg:px-[120px]">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-4xl font-bold text-gray-900 mb-6">Notre histoire</h2>
              <div className="space-y-4 text-gray-600">
                <p>
                  TechStartup a été fondée par un groupe d'amis universitaires qui partageaient une passion pour la technologie et l'innovation. Ce qui a commencé par des sessions de codage nocturnes et des projets de hackathon est devenu une équipe de développement à part entière.
                </p>
                <p>
                  Nous croyons que l'âge n'est qu'un nombre quand il s'agit de créer une technologie percutante. Notre perspective fraîche et notre enthousiasme nous poussent à relever des projets ambitieux et à fournir des solutions qui dépassent les attentes.
                </p>
                <p>
                  Aujourd'hui, nous travaillons sur des projets variés allant des applications web aux applications mobiles et aux solutions alimentées par l'IA, tout en maintenant notre esprit startup et notre engagement envers l'innovation.
                </p>
              </div>
            </div>
            <div className="relative">
              <div className="aspect-square rounded-2xl overflow-hidden shadow-2xl">
                <img
                  src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=600&h=600&fit=crop"
                  alt="Équipe travaillant ensemble"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="absolute -bottom-6 -right-6 w-32 h-32 rounded-full bg-sky-300 blur-3xl opacity-60" />
            </div>
          </div>
        </div>
      </section>

      <section className="py-24 bg-gradient-to-br from-sky-50 to-white">
        <div className="max-w-[1200px] mx-auto px-6 lg:px-[120px]">
          <div className="grid lg:grid-cols-2 gap-16">
            <div className="p-12 rounded-2xl bg-gradient-to-br from-sky-600 to-sky-300 text-white">
              <div className="w-16 h-16 rounded-lg bg-white/20 flex items-center justify-center mb-6">
                <Target size={32} />
              </div>
              <h2 className="text-3xl font-bold mb-4">Notre mission</h2>
              <p className="text-sky-100">
                Donner aux entreprises et aux particuliers les moyens de disposer de solutions technologiques innovantes qui résolvent des problèmes concrets. Nous nous efforçons de rendre la technologie accessible, efficace et percutante pour tous.
              </p>
            </div>
            <div className="p-12 rounded-2xl bg-gradient-to-br from-sky-600 to-sky-300 text-white">
              <div className="w-16 h-16 rounded-lg bg-white/20 flex items-center justify-center mb-6">
                <Eye size={32} />
              </div>
              <h2 className="text-3xl font-bold mb-4">Notre vision</h2>
              <p className="text-sky-100">
                Devenir une force leader dans l'industrie technologique, reconnue pour nos solutions innovantes, notre approche collaborative et notre engagement envers l'excellence. Nous visons à inspirer la prochaine génération de développeurs.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-24 bg-white">
        <div className="max-w-[1200px] mx-auto px-6 lg:px-[120px]">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Nos valeurs</h2>
            <p className="text-xl text-gray-600">Les principes qui guident tout ce que nous faisons</p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, index) => (
              <div key={index} className="text-center">
                <div className="w-20 h-20 rounded-full bg-gradient-to-br from-sky-600 to-sky-300 flex items-center justify-center text-white mx-auto mb-6">
                  {value.icon}
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-3">{value.title}</h3>
                <p className="text-gray-600">{value.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-24 bg-gradient-to-br from-sky-50 to-white">
        <div className="max-w-[1200px] mx-auto px-6 lg:px-[120px]">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Rencontrez l'équipe</h2>
            <p className="text-xl text-gray-600">Les personnes talentueuses derrière TechStartup</p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {team.map((member, index) => (
              <div
                key={index}
                className="text-center group"
              >
                <div className="mb-6 relative">
                  <div className="w-48 h-48 mx-auto rounded-2xl overflow-hidden shadow-lg group-hover:shadow-2xl transition-shadow">
                    <img
                      src={member.image}
                      alt={member.name}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                  </div>
                  <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-sky-700/0 to-sky-600/0 group-hover:from-sky-700/10 group-hover:to-sky-600/10 transition-all duration-300" />
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-1">{member.name}</h3>
                <p className="text-sky-600 mb-3">{member.role}</p>
                <p className="text-gray-600 text-sm">{member.bio}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

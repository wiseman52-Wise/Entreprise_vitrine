import { Link } from "react-router";
import { Github, Twitter, Linkedin, Mail } from "lucide-react";

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-gradient-to-br from-sky-50/30 to-white border-t border-sky-100/40">
      <div className="max-w-[1200px] mx-auto px-6 lg:px-[120px] py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="col-span-1 md:col-span-2">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-sky-600 to-sky-300 flex items-center justify-center">
                <span className="text-white font-bold text-xl">T</span>
              </div>
              <span className="font-semibold text-lg text-gray-900">TechStartup</span>
            </div>
            <p className="text-gray-600 mb-4">
              Un groupe de jeunes développeurs créant des solutions innovantes pour l'avenir.
            </p>
            <div className="flex gap-4">
              <a
                href="https://github.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full bg-sky-100/60 flex items-center justify-center text-sky-500 hover:bg-sky-200/60 transition-colors"
              >
                <Github size={20} />
              </a>
              <a
                href="https://twitter.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full bg-sky-100/60 flex items-center justify-center text-sky-500 hover:bg-sky-200/60 transition-colors"
              >
                <Twitter size={20} />
              </a>
              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full bg-sky-100/60 flex items-center justify-center text-sky-500 hover:bg-sky-200/60 transition-colors"
              >
                <Linkedin size={20} />
              </a>
              <a
                href="mailto:hello@techstartup.com"
                className="w-10 h-10 rounded-full bg-sky-100/60 flex items-center justify-center text-sky-500 hover:bg-sky-200/60 transition-colors"
              >
                <Mail size={20} />
              </a>
            </div>
          </div>

          <div>
            <h4 className="font-semibold text-gray-900 mb-4">Liens rapides</h4>
            <div className="flex flex-col gap-2">
              <Link to="/about" className="text-gray-600 hover:text-sky-600 transition-colors">
                À propos
              </Link>
              <Link to="/services" className="text-gray-600 hover:text-sky-600 transition-colors">
                Services
              </Link>
              <Link to="/projects" className="text-gray-600 hover:text-sky-600 transition-colors">
                Projets
              </Link>
              <Link to="/vlog" className="text-gray-600 hover:text-sky-600 transition-colors">
                Vlog
              </Link>
            </div>
          </div>

          <div>
            <h4 className="font-semibold text-gray-900 mb-4">Contact</h4>
            <div className="flex flex-col gap-2 text-gray-600">
              <p>hello@techstartup.com</p>
              <p>+224 620 99 67 03/ +224 625 75 27 35</p>
              <Link to="/contact" className="text-sky-600 hover:text-sky-500 transition-colors">
                Contactez-nous →
              </Link>
            </div>
          </div>
        </div>

        <div className="mt-8 pt-8 border-t border-sky-100/40 text-center text-gray-600">
          <p>&copy; {currentYear} TechStartup. Tous droits réservés.</p>
        </div>
      </div>
    </footer>
  );
}

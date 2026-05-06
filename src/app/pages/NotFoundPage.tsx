import { Link } from "react-router";
import { Home, ArrowLeft } from "lucide-react";

export function NotFoundPage() {
  return (
    <div className="min-h-[60vh] flex items-center justify-center bg-gradient-to-br from-sky-50 via-white to-sky-50">
      <div className="text-center px-6">
        <div className="mb-8">
          <h1 className="text-9xl font-bold text-transparent bg-clip-text bg-gradient-to-br from-sky-600 to-sky-300">
            404
          </h1>
        </div>
        <h2 className="text-3xl font-bold text-gray-900 mb-4">Page non trouvée</h2>
        <p className="text-xl text-gray-600 mb-8 max-w-md mx-auto">
          Désolé, la page que vous recherchez n'existe pas ou a été déplacée.
        </p>
        <div className="flex flex-wrap justify-center gap-4">
          <Link
            to="/"
            className="px-8 py-4 rounded-lg bg-sky-600 text-white hover:bg-sky-500 transition-colors flex items-center gap-2"
          >
            <Home size={20} />
            Accueil
          </Link>
          <button
            onClick={() => window.history.back()}
            className="px-8 py-4 rounded-lg bg-sky-100 text-sky-500 hover:bg-sky-200 transition-colors flex items-center gap-2"
          >
            <ArrowLeft size={20} />
            Retour
          </button>
        </div>
      </div>
    </div>
  );
}

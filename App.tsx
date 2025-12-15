import React, { useState, useEffect } from 'react';
import { generateItinerary } from './services/geminiService';
import { TripData } from './types';
import Itinerary from './components/Itinerary';
import CostEstimator from './components/CostEstimator';
import { Map, Users, AlertCircle, Loader2, RefreshCw, Navigation } from 'lucide-react';

const App: React.FC = () => {
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);
  const [tripData, setTripData] = useState<TripData | null>(null);
  const [travelers, setTravelers] = useState<number>(4);

  const loadTrip = async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await generateItinerary(travelers);
      setTripData(data);
    } catch (err) {
      setError("Não foi possível gerar o roteiro. Verifique sua chave de API ou tente novamente.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadTrip();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []); // Run once on mount

  const getFullRouteUrl = () => {
    if (!tripData) return "#";
    // Construct a google maps dir url
    // Start at Sao Bento, End at Sao Bento
    const stops = tripData.days.map(d => encodeURIComponent(d.location)).join('/');
    return `https://www.google.com/maps/dir/São+Bento+do+Sul/${stops}/São+Bento+do+Sul`;
  };

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Hero Header */}
      <header className="bg-slate-900 text-white pb-24 relative overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-full opacity-10">
            <svg className="h-full w-full" viewBox="0 0 100 100" preserveAspectRatio="none">
                <path d="M0 100 C 20 0 50 0 100 100 Z" fill="white" />
            </svg>
        </div>
        <div className="container mx-auto px-4 py-8 relative z-10">
          <nav className="flex justify-between items-center mb-12">
            <div className="flex items-center gap-2 font-bold text-xl">
              <Map className="w-6 h-6 text-blue-400" />
              <span>TripPlanner AI</span>
            </div>
            {tripData && (
              <a 
                href={getFullRouteUrl()} 
                target="_blank" 
                rel="noopener noreferrer"
                className="hidden md:flex items-center gap-2 bg-white/10 hover:bg-white/20 transition-colors px-4 py-2 rounded-full text-sm font-medium border border-white/20"
              >
                <Navigation className="w-4 h-4" />
                Ver Rota Completa no Maps
              </a>
            )}
          </nav>

          <div className="max-w-3xl">
            <h1 className="text-4xl md:text-5xl font-extrabold mb-4 leading-tight">
              Road Trip: Fim de Ano 2024/25
            </h1>
            <p className="text-lg text-slate-300 mb-8 max-w-xl">
              São Bento do Sul ➔ Grão-Pará ➔ Laguna ➔ Imbituba ➔ Guarda do Embaú.
            </p>
            
            <div className="flex flex-wrap items-center gap-4">
              <div className="inline-flex items-center bg-white/10 backdrop-blur-md rounded-lg p-2 pr-4 border border-white/20">
                <div className="px-3 border-r border-white/20 mr-3">
                   <span className="text-xs uppercase text-slate-400 font-semibold tracking-wider">Viajantes</span>
                </div>
                <Users className="w-5 h-5 text-blue-400 mr-3" />
                <input 
                  type="number" 
                  min="1" 
                  max="10"
                  value={travelers}
                  onChange={(e) => setTravelers(parseInt(e.target.value) || 1)}
                  className="bg-transparent border-none text-white w-12 font-bold focus:ring-0 focus:outline-none"
                />
                <button 
                  onClick={loadTrip} 
                  className="ml-4 bg-blue-600 hover:bg-blue-500 text-white px-4 py-1.5 rounded-md text-sm font-medium transition-colors flex items-center gap-2"
                  disabled={loading}
                >
                  {loading ? <Loader2 className="w-4 h-4 animate-spin" /> : <RefreshCw className="w-4 h-4" />}
                  Recalcular
                </button>
              </div>

              {tripData && (
                <a 
                  href={getFullRouteUrl()} 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="md:hidden flex items-center gap-2 bg-blue-600 text-white px-4 py-3 rounded-lg text-sm font-bold shadow-lg shadow-blue-900/20"
                >
                  <Navigation className="w-4 h-4" />
                  Rota Maps
                </a>
              )}
            </div>
          </div>
        </div>
      </header>

      <main className="container mx-auto px-4 -mt-20 relative z-20 pb-20">
        
        {loading ? (
          <div className="bg-white rounded-3xl p-12 shadow-xl text-center min-h-[400px] flex flex-col justify-center items-center">
            <Loader2 className="w-16 h-16 text-blue-600 animate-spin mb-4" />
            <h2 className="text-2xl font-bold text-slate-800">Planejando sua viagem...</h2>
            <p className="text-slate-500 mt-2">Calculando rotas, custos e melhores paradas.</p>
          </div>
        ) : error ? (
          <div className="bg-white rounded-3xl p-12 shadow-xl text-center">
            <div className="bg-red-50 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
               <AlertCircle className="w-8 h-8 text-red-500" />
            </div>
            <h2 className="text-xl font-bold text-slate-800">Ops, algo deu errado.</h2>
            <p className="text-slate-500 mt-2 mb-6">{error}</p>
            <button onClick={loadTrip} className="bg-slate-900 text-white px-6 py-3 rounded-xl font-medium hover:bg-slate-800 transition">
              Tentar Novamente
            </button>
          </div>
        ) : tripData ? (
          <div className="space-y-8">
            
            {/* Intro Card */}
            <div className="bg-white rounded-2xl p-6 md:p-8 shadow-sm border border-slate-200">
               <h2 className="text-2xl font-bold text-slate-800 mb-3">{tripData.tripName}</h2>
               <p className="text-slate-600 leading-relaxed">{tripData.summary}</p>
            </div>

            {/* Cost Section */}
            <section>
              <h3 className="text-xl font-bold text-slate-800 mb-4 px-1">Estimativa Financeira</h3>
              <CostEstimator data={tripData} travelers={travelers} />
            </section>

            {/* Timeline Section */}
            <section>
              <h3 className="text-xl font-bold text-slate-800 mb-6 px-1">Roteiro Detalhado</h3>
              <Itinerary days={tripData.days} />
            </section>

          </div>
        ) : null}

      </main>
      
      <footer className="bg-white border-t border-slate-200 py-8 text-center text-slate-500 text-sm">
        <div className="container mx-auto px-4">
          <p>© {new Date().getFullYear()} Road Trip Planner. Feito com React & Gemini AI.</p>
          <p className="mt-1 text-xs text-slate-400">Os valores são estimativas e podem variar.</p>
        </div>
      </footer>
    </div>
  );
};

export default App;
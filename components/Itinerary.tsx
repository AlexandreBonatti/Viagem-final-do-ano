import React from 'react';
import { DayPlan } from '../types';
import { MapPin, Clock, Calendar, ExternalLink } from 'lucide-react';

interface ItineraryProps {
  days: DayPlan[];
}

const Itinerary: React.FC<ItineraryProps> = ({ days }) => {
  
  const getMapsUrl = (query: string) => {
    return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(query)}`;
  };

  return (
    <div className="space-y-12 relative before:absolute before:inset-0 before:ml-5 before:-translate-x-px before:h-full before:w-0.5 before:bg-gradient-to-b before:from-transparent before:via-slate-300 before:to-transparent">
      {days.map((day, index) => (
        <div key={index} className="relative flex items-start group">
          <div className="absolute left-0 mt-1 h-10 w-10 flex items-center justify-center rounded-full bg-white border border-slate-200 shadow-sm z-10 group-hover:border-blue-500 transition-colors">
             <Calendar className="w-5 h-5 text-blue-600" />
          </div>
          <div className="ml-16 w-full">
            <div className="bg-white rounded-xl shadow-sm border border-slate-100 overflow-hidden hover:shadow-md transition-shadow">
              
              <div className="p-6">
                <div className="mb-6 border-b border-slate-50 pb-4">
                   <span className="text-blue-600 text-sm font-bold uppercase tracking-wider">{day.date}</span>
                   <h3 className="text-2xl font-bold text-slate-800 mt-1">{day.title}</h3>
                </div>

                <div className="flex flex-col sm:flex-row sm:justify-between sm:items-start mb-6 gap-4">
                  <div className="flex items-center text-slate-600 font-medium">
                    <MapPin className="w-5 h-5 mr-2 text-blue-500" />
                    {day.location}
                  </div>
                  
                  <a 
                    href={getMapsUrl(day.mapQuery || day.location)} 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="flex items-center justify-center px-4 py-2 rounded-lg bg-blue-50 text-blue-700 text-sm font-semibold hover:bg-blue-100 transition-colors"
                  >
                    Abrir no Maps
                    <ExternalLink className="w-4 h-4 ml-2" />
                  </a>
                </div>

                {/* Always Open Map */}
                <div className="mb-8 rounded-xl overflow-hidden border border-slate-200 shadow-inner bg-slate-100 h-64">
                  <iframe
                    width="100%"
                    height="100%"
                    style={{ border: 0 }}
                    loading="lazy"
                    allowFullScreen
                    referrerPolicy="no-referrer-when-downgrade"
                    src={`https://maps.google.com/maps?q=${encodeURIComponent(day.mapQuery || day.location)}&t=&z=13&ie=UTF8&iwloc=&output=embed`}
                    title={`Mapa de ${day.location}`}
                  ></iframe>
                </div>

                <div className="space-y-4">
                  {day.activities.map((activity, actIndex) => (
                    <div key={actIndex} className="flex items-start border-l-2 border-slate-100 pl-4 py-1">
                      <div className="flex-1">
                        <div className="flex items-center text-sm font-medium text-slate-700 flex-wrap gap-1">
                          <div className="flex items-center">
                              <Clock className="w-3 h-3 mr-1.5 text-slate-400" />
                              {activity.time}
                          </div>
                          {activity.location && (
                             <a 
                               href={getMapsUrl(activity.mapQuery || activity.location)}
                               target="_blank"
                               rel="noopener noreferrer"
                               className="ml-0 sm:ml-2 text-blue-500 hover:underline flex items-center text-xs sm:text-sm font-normal"
                             >
                                - {activity.location}
                             </a>
                          )}
                        </div>
                        <p className="text-slate-600 mt-1 text-sm">{activity.description}</p>
                      </div>
                      {activity.estimatedCost ? (
                          <div className="text-xs font-medium text-emerald-700 bg-emerald-50 px-2 py-1 rounded ml-2 whitespace-nowrap border border-emerald-100">
                             R$ {Math.round(activity.estimatedCost)}
                          </div>
                      ) : null}
                    </div>
                  ))}
                </div>
                
                <div className="mt-6 pt-4 border-t border-slate-100 flex justify-end">
                   <div className="text-sm font-semibold text-slate-700 flex items-center">
                      Total do dia (est.): 
                      <span className="ml-2 text-slate-900 bg-slate-100 px-3 py-1 rounded-md">R$ {Math.round(day.dailyTotal)}</span>
                   </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};

export default Itinerary;
// Pollution lumineuse : estimation de l'échelle de Bortle à partir des grandes agglomérations proches
// (loi de Walker : la lueur d'une ville décroît comme sa population × distance^-2,5).
// Estimation grossière, sans carte satellite : elle ne connaît que les villes de cette liste
// (et la population du lieu choisi, quand la recherche en ligne l'a donnée).
// [nom, latitude, longitude, population de l'agglomération en milliers]
const BIG = [
  ['Paris', 48.857, 2.352, 10800], ['Lyon', 45.764, 4.836, 2300], ['Marseille', 43.297, 5.37, 1900], ['Lille', 50.629, 3.057, 1500],
  ['Toulouse', 43.605, 1.444, 1450], ['Bordeaux', 44.838, -0.579, 1350], ['Nice', 43.71, 7.262, 1000], ['Nantes', 47.218, -1.554, 1000],
  ['Strasbourg', 48.573, 7.752, 850], ['Montpellier', 43.611, 3.877, 800], ['Rennes', 48.117, -1.678, 760], ['Grenoble', 45.188, 5.724, 700],
  ['Rouen', 49.443, 1.1, 670], ['Toulon', 43.124, 5.928, 630], ['Douai-Lens', 50.43, 2.95, 900], ['Avignon', 43.949, 4.806, 530],
  ['Saint-Étienne', 45.44, 4.387, 520], ['Tours', 47.394, 0.685, 500], ['Clermont-Ferrand', 45.778, 3.087, 500], ['Nancy', 48.692, 6.184, 500],
  ['Orléans', 47.903, 1.909, 450], ['Angers', 47.478, -0.563, 430], ['Metz', 49.12, 6.176, 400], ['Caen', 49.183, -0.371, 420],
  ['Dijon', 47.322, 5.041, 390], ['Le Havre', 49.494, 0.108, 330], ['Reims', 49.258, 4.032, 330], ['Brest', 48.39, -4.486, 320],
  ['Mulhouse', 47.75, 7.336, 290], ['Le Mans', 48.006, 0.199, 350], ['Amiens', 49.894, 2.296, 300], ['Perpignan', 42.699, 2.896, 330],
  ['Limoges', 45.834, 1.261, 290], ['Pau', 43.295, -0.371, 320], ['Bayonne', 43.493, -1.475, 320], ['Besançon', 47.238, 6.024, 280],
  ['Poitiers', 46.58, 0.34, 270], ['Annecy', 45.899, 6.129, 300], ['Nîmes', 43.837, 4.36, 270], ['Valenciennes', 50.358, 3.523, 340],
  ['Dunkerque', 51.034, 2.377, 250], ['La Rochelle', 46.16, -1.151, 220], ['Lorient', 47.748, -3.37, 210], ['Vannes', 47.658, -2.76, 170],
  ['Saint-Brieuc', 48.514, -2.765, 150], ['Quimper', 47.996, -4.102, 130], ['Saint-Nazaire', 47.273, -2.214, 220], ['Troyes', 48.297, 4.074, 200],
  ['Calais', 50.951, 1.858, 130], ['Boulogne-sur-Mer', 50.726, 1.614, 130], ['Cherbourg', 49.639, -1.616, 120], ['Saint-Malo', 48.649, -2.008, 140],
  ['Ajaccio', 41.919, 8.738, 110], ['Bastia', 42.697, 9.451, 100], ['Béziers', 43.344, 3.216, 180], ['Chambéry', 45.566, 5.92, 230],
  ['Valence', 44.933, 4.892, 190], ['Colmar', 48.079, 7.358, 130], ['Angoulême', 45.65, 0.156, 180], ['Niort', 46.323, -0.465, 150],
  ['Bourges', 47.081, 2.399, 140], ['Arcachon', 44.658, -1.168, 140], ['Biarritz', 43.483, -1.559, 60], ['Fréjus', 43.433, 6.737, 120],
  ['Cannes-Antibes', 43.58, 7.05, 400], ['Monaco', 43.738, 7.424, 120], ['Genève', 46.204, 6.143, 1000], ['Lausanne', 46.52, 6.633, 420],
  ['Bâle', 47.56, 7.59, 830], ['Zurich', 47.377, 8.54, 1400], ['Bruxelles', 50.85, 4.352, 2100], ['Anvers', 51.219, 4.402, 1100],
  ['Liège', 50.633, 5.567, 750], ['Charleroi', 50.411, 4.444, 500], ['Luxembourg', 49.611, 6.13, 600], ['Sarrebruck', 49.24, 6.997, 600],
  ['Ruhr', 51.45, 7.0, 5100], ['Cologne', 50.938, 6.96, 2000], ['Francfort', 50.11, 8.682, 2500], ['Stuttgart', 48.776, 9.183, 2700],
  ['Karlsruhe', 49.007, 8.404, 700], ['Munich', 48.137, 11.576, 2900], ['Amsterdam', 52.37, 4.895, 2500], ['Rotterdam-La Haye', 51.95, 4.4, 2600],
  ['Londres', 51.507, -0.128, 14000], ['Birmingham', 52.486, -1.89, 2900], ['Manchester', 53.48, -2.242, 2800], ['Southampton', 50.909, -1.404, 900],
  ['Barcelone', 41.385, 2.173, 5600], ['Madrid', 40.417, -3.704, 6700], ['Bilbao', 43.263, -2.935, 1000], ['Saint-Sébastien', 43.318, -1.981, 450],
  ['Valence (Esp.)', 39.47, -0.376, 1600], ['Turin', 45.07, 7.687, 1700], ['Milan', 45.464, 9.19, 4300], ['Gênes', 44.405, 8.946, 800],
  ['Rome', 41.903, 12.496, 4300], ['Naples', 40.852, 14.268, 3100], ['Lisbonne', 38.722, -9.139, 2900], ['Porto', 41.158, -8.629, 1700],
  ['Berlin', 52.52, 13.405, 4500], ['Hambourg', 53.551, 9.993, 3200], ['Vienne', 48.208, 16.373, 2900], ['Prague', 50.075, 14.438, 2200],
  ['Dublin', 53.35, -6.26, 2000], ['Copenhague', 55.676, 12.568, 2100], ['Stockholm', 59.329, 18.069, 2400], ['Varsovie', 52.23, 21.012, 3100],
  ['New York', 40.713, -74.006, 19500], ['Los Angeles', 34.052, -118.244, 13000], ['Chicago', 41.878, -87.63, 9400], ['Montréal', 45.502, -73.567, 4300],
  ['Tokyo', 35.676, 139.65, 37000], ['Pékin', 39.904, 116.407, 21000], ['Shanghai', 31.23, 121.474, 27000], ['Hong Kong', 22.32, 114.17, 7500],
  ['Séoul', 37.566, 126.978, 25000], ['Delhi', 28.614, 77.209, 31000], ['Mumbai', 19.076, 72.878, 21000], ['Le Caire', 30.044, 31.236, 21000],
  ['Istanbul', 41.008, 28.978, 15500], ['Moscou', 55.756, 37.617, 12600], ['São Paulo', -23.55, -46.633, 22000], ['Rio de Janeiro', -22.907, -43.173, 13500],
  ['Buenos Aires', -34.604, -58.382, 15500], ['Mexico', 19.433, -99.133, 22000], ['Sydney', -33.869, 151.209, 5300], ['Melbourne', -37.814, 144.963, 5100],
  ['Johannesburg', -26.204, 28.047, 6000], ['Lagos', 6.524, 3.379, 15000], ['Dubaï', 25.205, 55.271, 3500], ['Singapour', 1.352, 103.82, 5900],
  ['Casablanca', 33.573, -7.59, 4200], ['Alger', 36.754, 3.059, 3500], ['Tunis', 36.806, 10.181, 2400], ['Dakar', 14.716, -17.467, 3300],
  ['Saint-Denis (Réunion)', -20.882, 55.45, 200], ['Fort-de-France', 14.616, -61.059, 160], ['Pointe-à-Pitre', 16.241, -61.533, 250], ['Nouméa', -22.276, 166.458, 180],
];

const D2R = Math.PI / 180;
function km(a, b, c, d) {
  const x = Math.sin((c - a) * D2R / 2) ** 2 + Math.cos(a * D2R) * Math.cos(c * D2R) * Math.sin((d - b) * D2R / 2) ** 2;
  return 12742 * Math.asin(Math.sqrt(x));
}
const WORDS = ['', 'ciel excellent, parfaitement noir', 'ciel très noir', 'ciel rural', 'ciel rural, lueurs à l’horizon', 'ciel de périurbain', 'ciel de banlieue lumineuse', 'ciel de banlieue / petite ville', 'ciel de ville', 'ciel de centre-ville'];

// { bortle 1-9, word, near: ville la plus gênante }
export function bortle(place) {
  let I = 0.005, near = null, nk = 0;
  for (const [name, lat, lon, P] of BIG) {
    const d = km(place.lat, place.lon, lat, lon);
    if (d > 400) continue;
    const r = 3 + Math.sqrt(P) / 10; // rayon approximatif de l'agglomération
    const v = P * Math.pow(Math.max(d, r), -2.5);
    I += v;
    if (v > nk) { nk = v; near = name; }
  }
  if (place.pop > 0) { const P = place.pop / 1000; I += P * Math.pow(3 + Math.sqrt(P) / 10, -2.5); }
  const b = I > 15 ? 9 : I > 7 ? 8 : I > 3 ? 7 : I > 1 ? 6 : I > 0.35 ? 5 : I > 0.1 ? 4 : I > 0.025 ? 3 : 2;
  return { b, word: WORDS[b], near: nk > 0.02 ? near : null };
}

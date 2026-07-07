const now = Date.now();
const ago = (min) => new Date(now - min * 60000).toISOString();

const general = [
  { title: "Coalition talks stretch into a third week as budget deadline looms", description: "Negotiators remain split over spending priorities, with the finance committee set to reconvene Thursday.", source: { name: "Civic Wire" }, urlToImage: "https://images.unsplash.com/photo-1541872703-74c5e44368f9?w=800&q=60", publishedAt: ago(40), url: "#" },
  { title: "Coastal cities accelerate flood-barrier projects ahead of storm season", description: "Engineers say the new sea-wall designs could cut flood damage by nearly half in high-risk districts.", source: { name: "Harbor Report" }, urlToImage: "https://images.unsplash.com/photo-1500375592092-40eb2168fd21?w=800&q=60", publishedAt: ago(90), url: "#" },
  { title: "Regional rail expansion clears final funding hurdle", description: "The long-delayed line will connect four mid-sized cities by 2029, planners confirmed today.", source: { name: "Transit Desk" }, urlToImage: "https://images.unsplash.com/photo-1474487548417-781cb71495f3?w=800&q=60", publishedAt: ago(150), url: "#" },
  { title: "Farmers report early harvest amid shifting rainfall patterns", description: "Cooperative groups say yields are up this quarter, but warn the trend may not hold.", source: { name: "Field Notes" }, urlToImage: "https://images.unsplash.com/photo-1500937386664-56d1dfef3854?w=800&q=60", publishedAt: ago(210), url: "#" },
  { title: "City council approves pilot for free downtown transit loop", description: "The six-month trial begins next month, funded by a mix of grants and parking revenue.", source: { name: "Metro Ledger" }, urlToImage: "https://images.unsplash.com/photo-1519501025264-65ba15a82390?w=800&q=60", publishedAt: ago(260), url: "#" },
  { title: "Archivists digitize century-old shipping records", description: "The project opens a trove of trade data to researchers for the first time.", source: { name: "Public Record" }, urlToImage: "https://images.unsplash.com/photo-1481627834876-b7833e8f5570?w=800&q=60", publishedAt: ago(300), url: "#" },
];

const technology = [
  { title: "Chipmakers race to shrink energy use in next-gen processors", description: "New architectures promise a 30% efficiency gain without sacrificing raw performance.", source: { name: "Circuit Daily" }, urlToImage: "https://images.unsplash.com/photo-1518770660439-4636190af475?w=800&q=60", publishedAt: ago(35), url: "#" },
  { title: "Open-source foundation warns of funding gap for critical libraries", description: "Maintainers of widely-used packages say sponsorship has not kept pace with adoption.", source: { name: "Stack Weekly" }, urlToImage: "https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=800&q=60", publishedAt: ago(80), url: "#" },
  { title: "Startup unveils battery that charges in under five minutes", description: "Independent testing is still pending, but early demos have drawn investor attention.", source: { name: "Volt Line" }, urlToImage: "https://images.unsplash.com/photo-1593941707882-a5bba14938c7?w=800&q=60", publishedAt: ago(130), url: "#" },
  { title: "Regulators propose new rules for algorithmic pricing", description: "The draft framework would require disclosure whenever prices are set dynamically.", source: { name: "Policy Byte" }, urlToImage: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=800&q=60", publishedAt: ago(175), url: "#" },
  { title: "Robotics lab open-sources its warehouse navigation stack", description: "The release includes simulation tools that previously required a commercial license.", source: { name: "Automata Report" }, urlToImage: "https://images.unsplash.com/photo-1485827404703-89b55fcc595e?w=800&q=60", publishedAt: ago(220), url: "#" },
  { title: "Study finds mixed results for four-day workweek trials in tech firms", description: "Productivity held steady at most companies, though a third reported deadline slippage.", source: { name: "Work Quarterly" }, urlToImage: "https://images.unsplash.com/photo-1497215728101-856f4ea42174?w=800&q=60", publishedAt: ago(260), url: "#" },
];

export const DEMO_ARTICLES = {
  general,
  technology,
  business: general,
  science: technology,
  health: general,
  sports: general,
  entertainment: technology,
};

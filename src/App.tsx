import { useState, useEffect } from "react";
import { 
  BarChart3, 
  Database, 
  Zap, 
  Layers, 
  ShieldCheck, 
  Cpu, 
  Network, 
  Activity,
  Info,
  ChevronRight,
  RefreshCw
} from "lucide-react";
import { 
  Card, 
  CardContent, 
  CardDescription, 
  CardHeader, 
  CardTitle 
} from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Separator } from "@/components/ui/separator";
import { motion, AnimatePresence } from "framer-motion";
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  LineChart,
  Line,
  AreaChart,
  Area
} from "recharts";

// Types for our Big Data Stats
interface BigDataStats {
  volume: { total_petabytes: number; growth_rate: number };
  velocity: { events_per_second: number; latency_ms: number };
  variety: { structured: number; unstructured: number; semi_structured: number };
  veracity: { data_quality_score: number; noise_ratio: number };
  timestamp: number;
}

export default function App() {
  const [stats, setStats] = useState<BigDataStats | null>(null);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState("overview");

  const fetchStats = async () => {
    setLoading(true);
    try {
      const response = await fetch("/api/stats");
      const data = await response.json();
      setStats(data);
    } catch (error) {
      console.error("Error fetching stats:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchStats();
    const interval = setInterval(fetchStats, 10000); // Refresh every 10s
    return () => clearInterval(interval);
  }, []);

  const varietyData = stats ? [
    { name: "Structured", value: stats.variety.structured, color: "#10b981" },
    { name: "Unstructured", value: stats.variety.unstructured, color: "#f59e0b" },
    { name: "Semi-structured", value: stats.variety.semi_structured, color: "#3b82f6" },
  ] : [];

  return (
    <div className="min-h-screen bg-[#E4E3E0] text-[#141414] font-sans selection:bg-[#141414] selection:text-[#E4E3E0]">
      {/* Header */}
      <header className="border-b border-[#141414] p-6 flex justify-between items-center bg-white/50 backdrop-blur-sm sticky top-0 z-50">
        <div className="flex items-center gap-3">
          <div className="bg-[#141414] p-2 rounded-sm">
            <Database className="text-[#E4E3E0] w-6 h-6" />
          </div>
          <div>
            <h1 className="text-xl font-bold tracking-tighter uppercase">Big Data Engine</h1>
            <p className="text-[10px] font-mono opacity-50 uppercase tracking-widest">Interactive Concepts Dashboard v1.0.4</p>
          </div>
        </div>
        <div className="flex items-center gap-4">
          <div className="flex flex-col items-end">
            <span className="text-[10px] font-mono opacity-50 uppercase">System Status</span>
            <Badge variant="outline" className="border-[#141414] text-[10px] font-mono uppercase px-2 py-0">
              <span className="w-1.5 h-1.5 rounded-full bg-green-500 mr-1.5 animate-pulse" />
              Operational
            </Badge>
          </div>
          <button 
            onClick={fetchStats}
            className="p-2 border border-[#141414] hover:bg-[#141414] hover:text-[#E4E3E0] transition-colors"
          >
            <RefreshCw className={`w-4 h-4 ${loading ? 'animate-spin' : ''}`} />
          </button>
        </div>
      </header>

      <main className="p-6 max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* Sidebar / Navigation */}
        <div className="lg:col-span-3 space-y-6">
          <Card className="border-[#141414] rounded-none shadow-none bg-transparent">
            <CardHeader className="p-4 border-b border-[#141414]">
              <CardTitle className="text-xs font-mono uppercase opacity-50 italic">Navigation</CardTitle>
            </CardHeader>
            <CardContent className="p-0">
              <nav className="flex flex-col">
                {[
                  { id: "overview", label: "Overview", icon: BarChart3 },
                  { id: "concepts", label: "The 5 Vs", icon: Layers },
                  { id: "processing", label: "MapReduce", icon: Cpu },
                  { id: "storage", label: "HDFS Architecture", icon: Network },
                  { id: "realtime", label: "Real-time Stream", icon: Activity },
                ].map((item) => (
                  <button
                    key={item.id}
                    onClick={() => setActiveTab(item.id)}
                    className={`flex items-center gap-3 p-4 text-sm font-medium transition-all border-b border-[#141414]/10 last:border-0 hover:bg-[#141414] hover:text-[#E4E3E0] group ${activeTab === item.id ? 'bg-[#141414] text-[#E4E3E0]' : ''}`}
                  >
                    <item.icon className="w-4 h-4" />
                    {item.label}
                    <ChevronRight className={`ml-auto w-4 h-4 opacity-0 group-hover:opacity-100 transition-opacity ${activeTab === item.id ? 'opacity-100' : ''}`} />
                  </button>
                ))}
              </nav>
            </CardContent>
          </Card>

          <Card className="border-[#141414] rounded-none shadow-none bg-[#141414] text-[#E4E3E0]">
            <CardHeader className="p-4 border-b border-[#E4E3E0]/20">
              <CardTitle className="text-xs font-mono uppercase opacity-50 italic">Python Backend</CardTitle>
            </CardHeader>
            <CardContent className="p-4 space-y-4">
              <div className="space-y-1">
                <p className="text-[10px] font-mono opacity-50 uppercase">Active Script</p>
                <p className="text-xs font-mono">processor.py</p>
              </div>
              <div className="space-y-1">
                <p className="text-[10px] font-mono opacity-50 uppercase">Last Execution</p>
                <p className="text-xs font-mono">{stats ? new Date(stats.timestamp * 1000).toLocaleTimeString() : 'N/A'}</p>
              </div>
              <Separator className="bg-[#E4E3E0]/20" />
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 rounded-full bg-blue-400 animate-pulse" />
                <span className="text-[10px] font-mono uppercase">Processing Stream...</span>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Main Content Area */}
        <div className="lg:col-span-9 space-y-6">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.2 }}
            >
              {activeTab === "overview" && (
                <div className="space-y-6">
                  {/* Stats Grid */}
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                    <StatCard 
                      title="Volume" 
                      value={`${stats?.volume.total_petabytes.toFixed(1)} PB`} 
                      subValue={`+${stats?.volume.growth_rate}% growth`}
                      icon={Database}
                    />
                    <StatCard 
                      title="Velocity" 
                      value={`${(stats?.velocity.events_per_second || 0 / 1000).toFixed(0)}k eps`} 
                      subValue={`${stats?.velocity.latency_ms}ms latency`}
                      icon={Zap}
                    />
                    <StatCard 
                      title="Veracity" 
                      value={`${((stats?.veracity.data_quality_score || 0) * 100).toFixed(1)}%`} 
                      subValue={`${stats?.veracity.noise_ratio} noise ratio`}
                      icon={ShieldCheck}
                    />
                    <StatCard 
                      title="Variety" 
                      value={`${varietyData.length} Types`} 
                      subValue="Mixed formats"
                      icon={Layers}
                    />
                  </div>

                  {/* Charts Row */}
                  <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                    <Card className="border-[#141414] rounded-none shadow-none bg-white">
                      <CardHeader className="border-b border-[#141414]">
                        <CardTitle className="text-sm font-bold uppercase tracking-tight">Data Variety Distribution</CardTitle>
                        <CardDescription className="text-[10px] font-mono uppercase italic">Structured vs Unstructured vs Semi-structured</CardDescription>
                      </CardHeader>
                      <CardContent className="p-6 h-[300px]">
                        <ResponsiveContainer width="100%" height="100%">
                          <PieChart>
                            <Pie
                              data={varietyData}
                              cx="50%"
                              cy="50%"
                              innerRadius={60}
                              outerRadius={80}
                              paddingAngle={5}
                              dataKey="value"
                            >
                              {varietyData.map((entry, index) => (
                                <Cell key={`cell-${index}`} fill={entry.color} />
                              ))}
                            </Pie>
                            <Tooltip 
                              contentStyle={{ backgroundColor: '#141414', color: '#E4E3E0', border: 'none', borderRadius: '0px', fontFamily: 'monospace' }}
                            />
                          </PieChart>
                        </ResponsiveContainer>
                        <div className="flex justify-center gap-4 mt-4">
                          {varietyData.map((item) => (
                            <div key={item.name} className="flex items-center gap-2">
                              <div className="w-3 h-3" style={{ backgroundColor: item.color }} />
                              <span className="text-[10px] font-mono uppercase">{item.name}</span>
                            </div>
                          ))}
                        </div>
                      </CardContent>
                    </Card>

                    <Card className="border-[#141414] rounded-none shadow-none bg-white">
                      <CardHeader className="border-b border-[#141414]">
                        <CardTitle className="text-sm font-bold uppercase tracking-tight">Processing Velocity</CardTitle>
                        <CardDescription className="text-[10px] font-mono uppercase italic">Events per second (Simulated Stream)</CardDescription>
                      </CardHeader>
                      <CardContent className="p-6 h-[300px]">
                        <ResponsiveContainer width="100%" height="100%">
                          <AreaChart data={Array.from({ length: 20 }).map((_, i) => ({ time: i, val: Math.random() * 100 }))}>
                            <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#141414" strokeOpacity={0.1} />
                            <XAxis dataKey="time" hide />
                            <YAxis hide />
                            <Tooltip />
                            <Area type="monotone" dataKey="val" stroke="#141414" fill="#141414" fillOpacity={0.1} />
                          </AreaChart>
                        </ResponsiveContainer>
                      </CardContent>
                    </Card>
                  </div>
                </div>
              )}

              {activeTab === "concepts" && (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <ConceptCard 
                    title="Volume" 
                    description="The sheer amount of data generated every second. Big Data systems must handle petabytes and exabytes."
                    details="Think of global social media posts, sensor data from IoT devices, or financial transaction logs."
                    icon={Database}
                  />
                  <ConceptCard 
                    title="Velocity" 
                    description="The speed at which new data is generated and moves around. Real-time processing is often required."
                    details="Stock market fluctuations, credit card fraud detection, or live video streaming analytics."
                    icon={Zap}
                  />
                  <ConceptCard 
                    title="Variety" 
                    description="The different types of data: structured (SQL), semi-structured (JSON/XML), and unstructured (Video/Audio)."
                    details="Modern systems must ingest and process all these formats simultaneously without losing context."
                    icon={Layers}
                  />
                  <ConceptCard 
                    title="Veracity" 
                    description="The trustworthiness and quality of the data. Noise, bias, and abnormality must be handled."
                    details="Data cleaning, normalization, and validation are critical steps in the Big Data pipeline."
                    icon={ShieldCheck}
                  />
                </div>
              )}

              {activeTab === "processing" && (
                <Card className="border-[#141414] rounded-none shadow-none bg-white">
                  <CardHeader className="border-b border-[#141414]">
                    <CardTitle className="text-lg font-bold uppercase tracking-tight">MapReduce Visualizer</CardTitle>
                    <CardDescription className="text-xs italic">The core processing paradigm for distributed computing.</CardDescription>
                  </CardHeader>
                  <CardContent className="p-10">
                    <div className="flex flex-col items-center gap-8">
                      <div className="flex justify-between w-full max-w-2xl">
                        <div className="flex flex-col items-center gap-2">
                          <div className="w-16 h-16 border-2 border-[#141414] flex items-center justify-center font-bold">DATA</div>
                          <span className="text-[10px] font-mono uppercase">Input</span>
                        </div>
                        <div className="flex flex-col items-center gap-2">
                          <div className="flex gap-2">
                            <div className="w-8 h-8 bg-[#141414] animate-pulse" />
                            <div className="w-8 h-8 bg-[#141414] animate-pulse delay-75" />
                            <div className="w-8 h-8 bg-[#141414] animate-pulse delay-150" />
                          </div>
                          <span className="text-[10px] font-mono uppercase">Map Phase</span>
                        </div>
                        <div className="flex flex-col items-center gap-2">
                          <div className="w-12 h-12 border border-[#141414] rounded-full flex items-center justify-center italic">S</div>
                          <span className="text-[10px] font-mono uppercase">Shuffle</span>
                        </div>
                        <div className="flex flex-col items-center gap-2">
                          <div className="flex gap-1">
                            <div className="w-6 h-12 bg-[#141414]" />
                            <div className="w-6 h-8 bg-[#141414]" />
                          </div>
                          <span className="text-[10px] font-mono uppercase">Reduce</span>
                        </div>
                        <div className="flex flex-col items-center gap-2">
                          <div className="w-16 h-16 border-2 border-[#141414] bg-[#141414] text-[#E4E3E0] flex items-center justify-center font-bold">RESULT</div>
                          <span className="text-[10px] font-mono uppercase">Output</span>
                        </div>
                      </div>
                      
                      <div className="max-w-xl text-sm leading-relaxed text-center opacity-80">
                        MapReduce breaks down large tasks into smaller sub-tasks (Map), processes them in parallel across a cluster, shuffles the intermediate results, and then combines them (Reduce) to produce the final output.
                      </div>
                    </div>
                  </CardContent>
                </Card>
              )}

              {activeTab === "storage" && (
                <Card className="border-[#141414] rounded-none shadow-none bg-white">
                  <CardHeader className="border-b border-[#141414]">
                    <CardTitle className="text-lg font-bold uppercase tracking-tight">HDFS Architecture</CardTitle>
                    <CardDescription className="text-xs italic">Hadoop Distributed File System: The backbone of Big Data storage.</CardDescription>
                  </CardHeader>
                  <CardContent className="p-10">
                    <div className="grid grid-cols-3 gap-8">
                      <div className="col-span-3 flex justify-center">
                        <div className="w-48 p-4 border-2 border-[#141414] text-center bg-[#141414] text-[#E4E3E0]">
                          <h3 className="font-bold uppercase tracking-tighter">NameNode</h3>
                          <p className="text-[10px] font-mono opacity-50 uppercase">Master Node / Metadata</p>
                        </div>
                      </div>
                      <div className="flex justify-center"><DataNode id="1" /></div>
                      <div className="flex justify-center"><DataNode id="2" /></div>
                      <div className="flex justify-center"><DataNode id="3" /></div>
                    </div>
                    <div className="mt-10 p-6 border border-dashed border-[#141414] text-sm italic text-center">
                      "Data is split into blocks and replicated across multiple DataNodes. The NameNode manages the namespace and directs clients to the right DataNodes."
                    </div>
                  </CardContent>
                </Card>
              )}

              {activeTab === "realtime" && (
                <Card className="border-[#141414] rounded-none shadow-none bg-white overflow-hidden">
                  <CardHeader className="border-b border-[#141414] bg-[#141414] text-[#E4E3E0]">
                    <CardTitle className="text-lg font-bold uppercase tracking-tight flex items-center gap-2">
                      <Activity className="w-5 h-5 text-red-500 animate-pulse" />
                      Live Stream Simulation
                    </CardTitle>
                    <CardDescription className="text-xs text-[#E4E3E0]/60">Real-time data ingestion from simulated Python backend.</CardDescription>
                  </CardHeader>
                  <CardContent className="p-0">
                    <ScrollArea className="h-[400px] font-mono text-[10px] p-4 bg-black text-green-500">
                      {Array.from({ length: 50 }).map((_, i) => (
                        <div key={i} className="mb-1 opacity-80 hover:opacity-100 cursor-default">
                          <span className="opacity-30 mr-2">[{new Date().toISOString()}]</span>
                          <span className="text-blue-400">INGEST:</span> event_id={Math.random().toString(36).substring(7)} type=SENSOR_DATA value={Math.random().toFixed(4)} status=OK
                        </div>
                      ))}
                    </ScrollArea>
                  </CardContent>
                </Card>
              )}
            </motion.div>
          </AnimatePresence>
        </div>
      </main>

      <footer className="mt-12 border-t border-[#141414] p-8 bg-white/50">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="flex items-center gap-2">
            <Database className="w-5 h-5" />
            <span className="font-bold uppercase tracking-tighter">Big Data Engine</span>
          </div>
          <div className="flex gap-8 text-[10px] font-mono uppercase opacity-50">
            <a href="#" className="hover:opacity-100 transition-opacity">Documentation</a>
            <a href="#" className="hover:opacity-100 transition-opacity">API Reference</a>
            <a href="#" className="hover:opacity-100 transition-opacity">Python SDK</a>
            <a href="#" className="hover:opacity-100 transition-opacity">Privacy Policy</a>
          </div>
          <p className="text-[10px] font-mono opacity-50 uppercase">© 2026 Big Data Concepts Lab</p>
        </div>
      </footer>
    </div>
  );
}

function StatCard({ title, value, subValue, icon: Icon }: { title: string; value: string; subValue: string; icon: any }) {
  return (
    <Card className="border-[#141414] rounded-none shadow-none bg-white hover:bg-[#141414] hover:text-[#E4E3E0] transition-all group cursor-default">
      <CardHeader className="p-4 flex flex-row items-center justify-between space-y-0 pb-2">
        <CardTitle className="text-[10px] font-mono uppercase opacity-50 group-hover:opacity-70 italic">{title}</CardTitle>
        <Icon className="h-4 w-4 opacity-50 group-hover:opacity-100" />
      </CardHeader>
      <CardContent className="p-4 pt-0">
        <div className="text-2xl font-bold tracking-tighter">{value}</div>
        <p className="text-[10px] font-mono opacity-50 group-hover:opacity-70 uppercase mt-1">{subValue}</p>
      </CardContent>
    </Card>
  );
}

function ConceptCard({ title, description, details, icon: Icon }: { title: string; description: string; details: string; icon: any }) {
  return (
    <Card className="border-[#141414] rounded-none shadow-none bg-white group overflow-hidden">
      <div className="h-1 bg-[#141414] w-0 group-hover:w-full transition-all duration-500" />
      <CardHeader className="p-6">
        <div className="flex items-center gap-3 mb-2">
          <div className="p-2 border border-[#141414] group-hover:bg-[#141414] group-hover:text-[#E4E3E0] transition-colors">
            <Icon className="w-5 h-5" />
          </div>
          <CardTitle className="text-xl font-bold uppercase tracking-tighter">{title}</CardTitle>
        </div>
        <CardDescription className="text-sm text-[#141414] font-medium leading-relaxed">
          {description}
        </CardDescription>
      </CardHeader>
      <CardContent className="p-6 pt-0">
        <div className="p-4 bg-[#E4E3E0]/50 border-l-2 border-[#141414] text-xs italic">
          {details}
        </div>
      </CardContent>
    </Card>
  );
}

function DataNode({ id }: { id: string }) {
  return (
    <div className="w-32 p-3 border border-[#141414] text-center space-y-2 bg-white hover:bg-[#E4E3E0] transition-colors group">
      <div className="text-[10px] font-mono uppercase opacity-50">DataNode {id}</div>
      <div className="flex justify-center gap-1">
        <div className="w-4 h-4 bg-[#141414] opacity-20 group-hover:opacity-100 transition-opacity" />
        <div className="w-4 h-4 bg-[#141414] opacity-40 group-hover:opacity-100 transition-opacity" />
        <div className="w-4 h-4 bg-[#141414] opacity-10 group-hover:opacity-100 transition-opacity" />
      </div>
      <div className="text-[8px] font-mono uppercase">Replicating...</div>
    </div>
  );
}

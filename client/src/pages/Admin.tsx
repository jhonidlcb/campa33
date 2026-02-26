import { useQuery, useMutation } from "@tanstack/react-query";
import { type Supporter, type Activity, type News, type Proposal, type HomeContent } from "@shared/schema";
import { Trash2, Upload, Pencil, Search, Filter, TrendingUp, UserCheck, UserMinus, Users as UsersIcon, Home } from "lucide-react";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { useAuth } from "@/hooks/use-auth";
import { Loader2, LogOut, Download, Users, Calendar, Newspaper, Lightbulb, Plus, Palette, Settings } from "lucide-react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { insertActivitySchema, insertNewsSchema, insertProposalSchema, insertHomeContentSchema } from "@shared/schema";
import { apiRequest, queryClient } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useState, useEffect, useMemo } from "react";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell, PieChart, Pie } from 'recharts';

export default function Admin() {
  const { user, logoutMutation } = useAuth();
  const { toast } = useToast();
  const [theme, setTheme] = useState(localStorage.getItem("theme") || "colorado");
  const [searchTerm, setSearchTerm] = useState("");
  const [filterNeighborhood, setFilterNeighborhood] = useState("all");
  const [filterAge, setFilterAge] = useState("all");

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
    localStorage.setItem("theme", theme);
  }, [theme]);

  const { data: homeContent } = useQuery<HomeContent>({
    queryKey: ["/api/home-content"],
  });

  const { data: supporters, isLoading: loadingSupporters } = useQuery<Supporter[]>({
    queryKey: ["/api/supporters"],
  });

  const { data: activities, isLoading: loadingActivities } = useQuery<Activity[]>({
    queryKey: ["/api/activities"],
  });

  const { data: news, isLoading: loadingNews } = useQuery<News[]>({
    queryKey: ["/api/news"],
  });

  const { data: proposals, isLoading: loadingProposals } = useQuery<Proposal[]>({
    queryKey: ["/api/proposals"],
  });

  const updateHomeContentMutation = useMutation({
    mutationFn: async (data: any) => {
      const res = await apiRequest("POST", "/api/home-content", data);
      return res.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/home-content"] });
      toast({ title: "Éxito", description: "Contenido actualizado" });
    },
  });

  const createActivityMutation = useMutation({
    mutationFn: async (data: any) => {
      const res = await apiRequest("POST", "/api/activities", data);
      return res.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/activities"] });
      toast({ title: "Éxito", description: "Actividad creada correctamente" });
    },
  });

  const createNewsMutation = useMutation({
    mutationFn: async (data: any) => {
      const res = await apiRequest("POST", "/api/news", data);
      return res.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/news"] });
      toast({ title: "Éxito", description: "Noticia publicada correctamente" });
    },
  });

  const createProposalMutation = useMutation({
    mutationFn: async (data: any) => {
      const res = await apiRequest("POST", "/api/proposals", data);
      return res.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/proposals"] });
      toast({ title: "Éxito", description: "Propuesta añadida correctamente" });
    },
  });

  const updateActivityMutation = useMutation({
    mutationFn: async ({ id, data }: { id: number, data: any }) => {
      const res = await apiRequest("PATCH", `/api/activities/${id}`, data);
      return res.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/activities"] });
      toast({ title: "Éxito", description: "Actividad actualizada" });
    },
  });

  const updateNewsMutation = useMutation({
    mutationFn: async ({ id, data }: { id: number, data: any }) => {
      const res = await apiRequest("PATCH", `/api/news/${id}`, data);
      return res.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/news"] });
      toast({ title: "Éxito", description: "Noticia actualizada" });
    },
  });

  const updateProposalMutation = useMutation({
    mutationFn: async ({ id, data }: { id: number, data: any }) => {
      const res = await apiRequest("PATCH", `/api/proposals/${id}`, data);
      return res.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/proposals"] });
      toast({ title: "Éxito", description: "Propuesta actualizada" });
    },
  });

  const deleteActivityMutation = useMutation({
    mutationFn: async (id: number) => {
      await apiRequest("DELETE", `/api/activities/${id}`);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/activities"] });
      toast({ title: "Éxito", description: "Actividad eliminada" });
    },
  });

  const deleteNewsMutation = useMutation({
    mutationFn: async (id: number) => {
      await apiRequest("DELETE", `/api/news/${id}`);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/news"] });
      toast({ title: "Éxito", description: "Noticia eliminada" });
    },
  });

  const deleteProposalMutation = useMutation({
    mutationFn: async (id: number) => {
      await apiRequest("DELETE", `/api/proposals/${id}`);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/proposals"] });
      toast({ title: "Éxito", description: "Propuesta eliminada" });
    },
  });

  const homeForm = useForm({
    resolver: zodResolver(insertHomeContentSchema),
    values: homeContent ? {
      heroTitle: homeContent.heroTitle,
      heroSubtitle: homeContent.heroSubtitle,
      heroImage: homeContent.heroImage || "",
      allianceName: homeContent.allianceName || "ALIANZA POR EL CAMBIO",
      allianceMovement: homeContent.allianceMovement || "ALIANZA POR EL PROGRESO 2026",
      candidateName: homeContent.candidateName || "Candidato Lista 1",
      candidateRole: homeContent.candidateRole || "Opción a Concejal Municipal",
      candidateImage: homeContent.candidateImage || "",
      candidateListNumber: homeContent.candidateListNumber || "AL",
      theme: homeContent.theme || "colorado",
      transparencyText: homeContent.transparencyText || "Publicaremos informes trimestrales de gestión accesibles a todos los vecinos.",
    } : { 
      heroTitle: "", 
      heroSubtitle: "", 
      heroImage: "",
      allianceName: "",
      allianceMovement: "",
      candidateName: "",
      candidateRole: "",
      candidateImage: "",
      candidateListNumber: "AL",
      theme: "colorado",
      transparencyText: "Publicaremos informes trimestrales de gestión accesibles a todos los vecinos.",
    },
  });

  const activityForm = useForm({
    resolver: zodResolver(insertActivitySchema),
    defaultValues: { title: "", description: "", date: new Date().toISOString().split("T")[0], imageUrl: "" },
  });

  const newsForm = useForm({
    resolver: zodResolver(insertNewsSchema),
    defaultValues: { title: "", content: "", imageUrl: "" },
  });

  const proposalForm = useForm({
    resolver: zodResolver(insertProposalSchema),
    defaultValues: { title: "", problem: "", solution: "", category: "Salud" },
  });

  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>, callback: (url: string) => void) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const formData = new FormData();
    formData.append("file", file);

    try {
      const res = await fetch("/api/upload", {
        method: "POST",
        body: formData,
      });
      if (!res.ok) throw new Error("Upload failed");
      const { url } = await res.json();
      callback(url);
      toast({ title: "Éxito", description: "Imagen subida correctamente" });
    } catch (err) {
      toast({ title: "Error", description: "Error al subir imagen", variant: "destructive" });
    }
  };

  const exportToExcel = () => {
    if (!supporters) return;
    const headers = "Nombre,Barrio,Tipo de Zona,Teléfono,Cédula,Edad,Familia,Mensaje,Fecha\n";
    const csvContent = "data:text/csv;charset=utf-8," + 
      headers + 
      supporters.map(s => `"${s.name}","${s.neighborhood}","${s.neighborhoodType}","${s.phone}","${s.cedula}","${s.ageRange}","${s.familySize}","${(s.message || "").replace(/"/g, '""')}","${s.createdAt}"`).join("\n");
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement("a");
    link.setAttribute("href", encodedUri);
    link.setAttribute("download", `simpatizantes_${new Date().toISOString().split('T')[0]}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const stats = useMemo(() => {
    if (!supporters) return null;

    const byNeighborhood: Record<string, number> = {};
    let over18 = 0;
    let under18 = 0;
    let totalFamilySize = 0;
    let familyCount = 0;

    supporters.forEach(s => {
      // Neighborhood stats
      byNeighborhood[s.neighborhood] = (byNeighborhood[s.neighborhood] || 0) + 1;
      
      // Age stats
      if (s.ageRange === "16–17") {
        under18++;
      } else {
        over18++;
      }

      // Family size stats
      const sizeMap: Record<string, number> = { "1–2": 1.5, "3–4": 3.5, "5–6": 5.5, "7+": 8 };
      if (s.familySize && sizeMap[s.familySize]) {
        totalFamilySize += sizeMap[s.familySize];
        familyCount++;
      }
    });

    const neighborhoodData = Object.entries(byNeighborhood)
      .map(([name, value]) => ({ name, value }))
      .sort((a, b) => b.value - a.value);

    return {
      neighborhoodData,
      over18,
      under18,
      avgFamilySize: familyCount > 0 ? (totalFamilySize / familyCount).toFixed(1) : 0,
      topNeighborhoods: neighborhoodData.slice(0, 5)
    };
  }, [supporters]);

  const filteredSupporters = useMemo(() => {
    if (!supporters) return [];
    return supporters.filter(s => {
      const matchesSearch = s.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
                           s.neighborhood.toLowerCase().includes(searchTerm.toLowerCase()) ||
                           s.phone.includes(searchTerm);
      const matchesNeighborhood = filterNeighborhood === "all" || s.neighborhood === filterNeighborhood;
      const matchesAge = filterAge === "all" || s.ageRange === filterAge;
      return matchesSearch && matchesNeighborhood && matchesAge;
    });
  }, [supporters, searchTerm, filterNeighborhood, filterAge]);

  const uniqueNeighborhoods = useMemo(() => {
    if (!supporters) return [];
    return Array.from(new Set(supporters.map(s => s.neighborhood))).sort();
  }, [supporters]);

  if (loadingSupporters || loadingActivities || loadingNews || loadingProposals) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <Loader2 className="h-8 w-8 animate-spin text-red-700" />
      </div>
    );
  }

  return (
    <div className="flex h-screen bg-slate-50 overflow-hidden">
      {/* Sidebar Navigation */}
      <aside className="w-64 bg-slate-900 text-slate-300 flex flex-col shadow-xl z-20">
        <div className="p-6 border-b border-slate-800">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center text-white">
              <TrendingUp className="h-5 w-5" />
            </div>
            <h1 className="text-lg font-bold text-white tracking-tight">Electoral Pro</h1>
          </div>
        </div>
        
        <nav className="flex-1 p-4 space-y-2">
          {[
            { id: 'overview', label: 'Panel General', icon: Home },
            { id: 'supporters', label: 'Simpatizantes', icon: UsersIcon },
            { id: 'content', label: 'Gestión Contenido', icon: Newspaper },
            { id: 'settings', label: 'Configuración', icon: Settings },
          ].map((item) => (
            <button
              key={item.id}
              onClick={() => {
                const tabsList = document.querySelector('[role="tablist"]');
                const trigger = tabsList?.querySelector(`[value="${item.id}"]`) as HTMLButtonElement;
                trigger?.click();
              }}
              className="flex items-center gap-3 w-full px-4 py-3 rounded-xl transition-all duration-200 hover:bg-slate-800 hover:text-white group"
            >
              <item.icon className="h-5 w-5 group-hover:scale-110 transition-transform" />
              <span className="font-medium">{item.label}</span>
            </button>
          ))}
        </nav>

        <div className="p-4 mt-auto border-t border-slate-800">
          <div className="bg-slate-800/50 rounded-xl p-4 mb-4">
            <p className="text-xs text-slate-500 uppercase font-bold tracking-widest mb-1">Usuario</p>
            <p className="text-sm font-semibold text-white truncate">{user?.username}</p>
          </div>
          <Button 
            variant="ghost" 
            onClick={() => logoutMutation.mutate()} 
            className="w-full justify-start text-slate-400 hover:text-red-400 hover:bg-red-400/10 rounded-xl"
          >
            <LogOut className="h-5 w-5 mr-3" /> Salir del Sistema
          </Button>
        </div>
      </aside>

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Top Header */}
        <header className="h-20 bg-white border-b border-slate-200 flex items-center justify-between px-8 z-10">
          <h2 className="text-xl font-bold text-slate-800">Panel de Control Electoral</h2>
          <div className="flex items-center gap-6">
            <div className="flex items-center gap-3 px-4 py-2 bg-slate-50 rounded-full border border-slate-100">
              <Palette className="h-4 w-4 text-slate-400" />
              <Select value={theme} onValueChange={setTheme}>
                <SelectTrigger className="border-none bg-transparent shadow-none focus:ring-0 w-[140px] h-auto p-0 text-sm font-medium">
                  <SelectValue placeholder="Estilo" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="colorado">Colorado (Rojo)</SelectItem>
                  <SelectItem value="alianza">Alianza (Naranja)</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center text-blue-600 font-bold border-2 border-white shadow-sm">
              {user?.username?.charAt(0).toUpperCase()}
            </div>
          </div>
        </header>

        {/* Scrollable Content */}
        <main className="flex-1 overflow-y-auto p-8 custom-scrollbar">
          <Tabs defaultValue="overview" className="w-full">
            <TabsList className="hidden">
              <TabsTrigger value="overview">Resumen</TabsTrigger>
              <TabsTrigger value="supporters">Simpatizantes</TabsTrigger>
              <TabsTrigger value="content">Contenido</TabsTrigger>
              <TabsTrigger value="settings">Ajustes Web</TabsTrigger>
            </TabsList>

            <TabsContent value="overview" className="mt-0 space-y-8">
              {/* Existing modernized statistics section */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-10">
              <Card className="bg-white shadow-xl hover:shadow-2xl transition-all duration-300 border-none rounded-2xl overflow-hidden group">
                <CardContent className="p-7">
                  <div className="flex justify-between items-start">
                    <div className="space-y-2">
                      <p className="text-xs font-bold text-slate-400 uppercase tracking-widest">Total Simpatizantes</p>
                      <h3 className="text-4xl font-black text-slate-900 leading-none">{supporters?.length || 0}</h3>
                    </div>
                    <div className="p-4 bg-blue-50 rounded-2xl group-hover:bg-blue-600 transition-colors duration-300">
                      <Users className="h-7 w-7 text-blue-600 group-hover:text-white"/>
                    </div>
                  </div>
                  <div className="mt-6 flex items-center text-sm">
                    <div className="flex items-center px-2 py-1 bg-green-50 text-green-600 rounded-lg font-bold">
                      <TrendingUp className="h-3.5 w-3.5 mr-1" /> +12%
                    </div>
                    <span className="text-slate-400 ml-3 font-medium">vs mes anterior</span>
                  </div>
                </CardContent>
              </Card>

              <Card className="bg-white shadow-xl hover:shadow-2xl transition-all duration-300 border-none rounded-2xl overflow-hidden group">
                <CardContent className="p-7">
                  <div className="flex justify-between items-start">
                    <div className="space-y-2">
                      <p className="text-xs font-bold text-slate-400 uppercase tracking-widest">Habilitados (+18)</p>
                      <h3 className="text-4xl font-black text-slate-900 leading-none">{stats?.over18 || 0}</h3>
                    </div>
                    <div className="p-4 bg-emerald-50 rounded-2xl group-hover:bg-emerald-600 transition-colors duration-300">
                      <UserCheck className="h-7 w-7 text-emerald-600 group-hover:text-white"/>
                    </div>
                  </div>
                  <div className="mt-6">
                    <div className="flex justify-between items-end mb-2">
                      <p className="text-xs font-bold text-slate-500 uppercase">Padrón potencial</p>
                      <p className="text-xs font-black text-emerald-600">{supporters?.length ? Math.round((stats?.over18 || 0) / supporters.length * 100) : 0}%</p>
                    </div>
                    <div className="w-full bg-slate-100 h-2.5 rounded-full overflow-hidden">
                      <div 
                        className="bg-emerald-500 h-full rounded-full transition-all duration-1000 ease-out" 
                        style={{ width: `${supporters?.length ? ((stats?.over18 || 0) / supporters.length * 100) : 0}%` }}
                      ></div>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="bg-white shadow-xl hover:shadow-2xl transition-all duration-300 border-none rounded-2xl overflow-hidden group">
                <CardContent className="p-7">
                  <div className="flex justify-between items-start">
                    <div className="space-y-2">
                      <p className="text-xs font-bold text-slate-400 uppercase tracking-widest">Futuros Votantes</p>
                      <h3 className="text-4xl font-black text-slate-900 leading-none">{stats?.under18 || 0}</h3>
                    </div>
                    <div className="p-4 bg-orange-50 rounded-2xl group-hover:bg-orange-600 transition-colors duration-300">
                      <UserMinus className="h-7 w-7 text-orange-600 group-hover:text-white"/>
                    </div>
                  </div>
                  <div className="mt-6">
                    <p className="text-sm font-medium text-slate-500 leading-relaxed">
                      Jóvenes de 16-17 años identificados para seguimiento territorial.
                    </p>
                  </div>
                </CardContent>
              </Card>

              <Card className="bg-white shadow-xl hover:shadow-2xl transition-all duration-300 border-none rounded-2xl overflow-hidden group">
                <CardContent className="p-7">
                  <div className="flex justify-between items-start">
                    <div className="space-y-2">
                      <p className="text-xs font-bold text-slate-400 uppercase tracking-widest">Alcance Familiar</p>
                      <h3 className="text-4xl font-black text-slate-900 leading-none">{stats?.avgFamilySize || 0}</h3>
                    </div>
                    <div className="p-4 bg-purple-50 rounded-2xl group-hover:bg-purple-600 transition-colors duration-300">
                      <Home className="h-7 w-7 text-purple-600 group-hover:text-white"/>
                    </div>
                  </div>
                  <div className="mt-6 flex items-center p-3 bg-slate-50 rounded-xl">
                    <UsersIcon className="h-4 w-4 mr-2 text-purple-400" />
                    <span className="text-xs font-bold text-slate-600 uppercase">Promedio personas / hogar</span>
                  </div>
                </CardContent>
              </Card>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-10">
              <Card className="lg:col-span-2 bg-white shadow-xl border-none rounded-2xl overflow-hidden">
                <CardHeader className="border-b border-slate-50 p-7">
                  <div className="flex items-center justify-between">
                    <div>
                      <CardTitle className="text-2xl font-black text-slate-800 tracking-tight">Distribución Territorial</CardTitle>
                      <CardDescription className="text-slate-500 font-medium">Simpatizantes segmentados por barrios clave</CardDescription>
                    </div>
                  </div>
                </CardHeader>
                <CardContent className="p-7">
                  <div className="h-[400px] w-full">
                    <ResponsiveContainer width="100%" height="100%">
                      <BarChart 
                        data={stats?.neighborhoodData || []} 
                        margin={{ top: 20, right: 30, left: 0, bottom: 60 }}
                        barSize={45}
                      >
                        <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f8fafc" />
                        <XAxis 
                          dataKey="name" 
                          angle={-45} 
                          textAnchor="end" 
                          interval={0} 
                          height={80} 
                          tick={{fontSize: 12, fill: '#94a3b8', fontWeight: 600}}
                          axisLine={{stroke: '#f1f5f9'}}
                        />
                        <YAxis 
                          tick={{fontSize: 12, fill: '#94a3b8', fontWeight: 600}} 
                          axisLine={false}
                          tickLine={false}
                        />
                        <Tooltip 
                          cursor={{fill: '#f8fafc'}}
                          contentStyle={{ 
                            borderRadius: '16px', 
                            border: 'none', 
                            boxShadow: '0 20px 25px -5px rgba(0,0,0,0.1), 0 10px 10px -5px rgba(0,0,0,0.04)',
                            padding: '16px',
                            fontWeight: 'bold'
                          }}
                        />
                        <Bar 
                          dataKey="value" 
                          fill="#3b82f6" 
                          radius={[8, 8, 0, 0]}
                          animationDuration={1500}
                          label={{ position: 'top', fill: '#64748b', fontSize: 12, fontWeight: 'bold', offset: 10 }}
                        >
                          {(stats?.neighborhoodData || []).map((entry, index) => (
                            <Cell key={`cell-${index}`} fill={['#3b82f6', '#10b981', '#f59e0b', '#8b5cf6', '#ef4444'][index % 5]} />
                          ))}
                        </Bar>
                      </BarChart>
                    </ResponsiveContainer>
                  </div>
                </CardContent>
              </Card>

              <div className="grid grid-cols-1 gap-8">
                <Card className="bg-white shadow-xl border-none rounded-2xl overflow-hidden">
                  <CardHeader className="border-b border-slate-50 p-7">
                    <CardTitle className="text-2xl font-black text-slate-800 tracking-tight">Composición Edad</CardTitle>
                    <CardDescription className="text-slate-500 font-medium">Segmentación por rango etario</CardDescription>
                  </CardHeader>
                  <CardContent className="p-7">
                    <div className="h-[300px] w-full flex items-center justify-center relative">
                      <ResponsiveContainer width="100%" height="100%">
                        <PieChart>
                          <Pie
                            data={[
                              { name: 'Habilitados (+18)', value: stats?.over18 || 0 },
                              { name: 'Menores (16-17)', value: stats?.under18 || 0 }
                            ]}
                            innerRadius={80}
                            outerRadius={110}
                            paddingAngle={8}
                            dataKey="value"
                            animationDuration={1500}
                          >
                            <Cell fill="#10b981" />
                            <Cell fill="#f59e0b" />
                          </Pie>
                          <Tooltip 
                            contentStyle={{ 
                              borderRadius: '16px', 
                              border: 'none', 
                              boxShadow: '0 10px 15px -3px rgba(0,0,0,0.1)',
                              padding: '12px'
                            }}
                          />
                        </PieChart>
                      </ResponsiveContainer>
                      <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
                        <span className="text-3xl font-black text-slate-900">{supporters?.length || 0}</span>
                        <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Total</span>
                      </div>
                    </div>
                    <div className="mt-8 space-y-4">
                      <div className="flex items-center justify-between p-3 bg-emerald-50 rounded-xl">
                        <div className="flex items-center gap-3">
                          <div className="w-3 h-3 rounded-full bg-emerald-500" />
                          <span className="text-sm font-bold text-slate-700">Habilitados</span>
                        </div>
                        <span className="text-sm font-black text-emerald-700">{Math.round(((stats?.over18 || 0) / (supporters?.length || 1)) * 100)}%</span>
                      </div>
                      <div className="flex items-center justify-between p-3 bg-orange-50 rounded-xl">
                        <div className="flex items-center gap-3">
                          <div className="w-3 h-3 rounded-full bg-orange-500" />
                          <span className="text-sm font-bold text-slate-700">Futuros Votantes</span>
                        </div>
                        <span className="text-sm font-black text-orange-700">{Math.round(((stats?.under18 || 0) / (supporters?.length || 1)) * 100)}%</span>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <Card className="bg-white shadow-xl border-none rounded-2xl overflow-hidden">
                  <CardHeader className="border-b border-slate-50 p-7">
                    <CardTitle className="text-2xl font-black text-slate-800 tracking-tight">Top Barrios</CardTitle>
                  </CardHeader>
                  <CardContent className="p-7">
                    <div className="space-y-4">
                      {stats?.topNeighborhoods.map((n, i) => (
                        <div key={n.name} className="flex items-center justify-between p-3 rounded-xl hover:bg-slate-50 transition-colors">
                          <div className="flex items-center gap-4">
                            <span className={`w-8 h-8 rounded-lg flex items-center justify-center text-sm font-bold ${
                              i === 0 ? 'bg-yellow-400 text-white shadow-sm' : 
                              i === 1 ? 'bg-slate-300 text-white shadow-sm' : 
                              i === 2 ? 'bg-amber-600 text-white shadow-sm' : 
                              'bg-slate-100 text-slate-400'
                            }`}>
                              {i + 1}
                            </span>
                            <div className="flex flex-col">
                              <span className="text-sm font-bold text-slate-700">{n.name}</span>
                              <div className="w-32 bg-slate-100 h-1 rounded-full mt-1.5 overflow-hidden">
                                <div 
                                  className="bg-blue-500 h-full rounded-full" 
                                  style={{ width: `${(n.value / (stats?.topNeighborhoods[0]?.value || 1)) * 100}%` }}
                                ></div>
                              </div>
                            </div>
                          </div>
                          <div className="text-right">
                            <span className="text-lg font-bold text-blue-600">{n.value}</span>
                            <p className="text-[10px] text-slate-400 uppercase font-bold tracking-tighter">Personas</p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </div>
            </div>
          </TabsContent>

          <TabsContent value="supporters">
            <Card className="shadow-sm">
              <CardHeader className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div>
                  <CardTitle className="text-2xl font-bold">Gestión de Simpatizantes</CardTitle>
                  <CardDescription>Visualiza y filtra los datos territoriales de la campaña.</CardDescription>
                </div>
                <div className="flex flex-wrap gap-2">
                  <Button onClick={exportToExcel} variant="outline" className="border-blue-200 hover:bg-blue-50">
                    <Download className="h-4 w-4 mr-2 text-blue-600" /> Exportar CSV
                  </Button>
                </div>
              </CardHeader>
              <CardContent>
                <div className="flex flex-col md:flex-row gap-4 mb-6">
                  <div className="relative flex-1">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                    <Input 
                      placeholder="Buscar por nombre, barrio o teléfono..." 
                      className="pl-10"
                      value={searchTerm}
                      onChange={(e) => setSearchTerm(e.target.value)}
                    />
                  </div>
                  <Select value={filterNeighborhood} onValueChange={setFilterNeighborhood}>
                    <SelectTrigger className="w-full md:w-[200px]">
                      <Filter className="h-4 w-4 mr-2" />
                      <SelectValue placeholder="Filtrar por Barrio" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">Todos los Barrios</SelectItem>
                      {uniqueNeighborhoods.map(n => (
                        <SelectItem key={n} value={n}>{n}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                  <Select value={filterAge} onValueChange={setFilterAge}>
                    <SelectTrigger className="w-full md:w-[150px]">
                      <SelectValue placeholder="Edad" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">Todas las edades</SelectItem>
                      <SelectItem value="16–17">16–17 años</SelectItem>
                      <SelectItem value="18–25">18–25 años</SelectItem>
                      <SelectItem value="26–40">26–40 años</SelectItem>
                      <SelectItem value="41–60">41–60 años</SelectItem>
                      <SelectItem value="60+">60+ años</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="rounded-md border">
                  <Table>
                    <TableHeader className="bg-gray-50">
                      <TableRow>
                        <TableHead className="font-bold">Nombre</TableHead>
                        <TableHead className="font-bold">Barrio</TableHead>
                        <TableHead className="font-bold">Zona</TableHead>
                        <TableHead className="font-bold">Teléfono</TableHead>
                        <TableHead className="font-bold">Cédula</TableHead>
                        <TableHead className="font-bold text-center">Edad</TableHead>
                        <TableHead className="font-bold text-center">Familia</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {filteredSupporters.length > 0 ? (
                        filteredSupporters.map((s) => (
                          <TableRow key={s.id} className="hover:bg-gray-50/50">
                            <TableCell className="font-medium">{s.name}</TableCell>
                            <TableCell>{s.neighborhood}</TableCell>
                            <TableCell>
                              <span className="px-2 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider bg-blue-100 text-blue-700">
                                {s.neighborhoodType}
                              </span>
                            </TableCell>
                            <TableCell>{s.phone}</TableCell>
                            <TableCell className="font-mono text-xs">{s.cedula}</TableCell>
                            <TableCell className="text-center">
                              <span className={`px-2 py-1 rounded-md text-xs ${s.ageRange === '16–17' ? 'bg-orange-100 text-orange-700' : 'bg-green-100 text-green-700'}`}>
                                {s.ageRange}
                              </span>
                            </TableCell>
                            <TableCell className="text-center font-bold text-muted-foreground">{s.familySize}</TableCell>
                          </TableRow>
                        ))
                      ) : (
                        <TableRow>
                          <TableCell colSpan={7} className="h-24 text-center text-muted-foreground">
                            No se encontraron simpatizantes con los filtros aplicados.
                          </TableCell>
                        </TableRow>
                      )}
                    </TableBody>
                  </Table>
                </div>
                <div className="mt-4 text-sm text-muted-foreground">
                  Mostrando {filteredSupporters.length} de {supporters?.length} registros
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="content" className="space-y-8">
            <div className="grid grid-cols-1 xl:grid-cols-2 gap-8">
              <Card className="bg-white shadow-xl border-none rounded-2xl overflow-hidden">
                <CardHeader className="border-b border-slate-50 p-7 flex flex-row items-center justify-between">
                  <div>
                    <CardTitle className="text-2xl font-black text-slate-800 tracking-tight">Actividades Territoriales</CardTitle>
                    <CardDescription className="text-slate-500 font-medium">Gestión de presencia en los barrios.</CardDescription>
                  </div>
                  <Dialog>
                    <DialogTrigger asChild>
                      <Button className="bg-blue-600 hover:bg-blue-700 text-white rounded-xl shadow-lg shadow-blue-200 transition-all active:scale-95">
                        <Plus className="h-4 w-4 mr-2"/> Nueva Actividad
                      </Button>
                    </DialogTrigger>
                    <DialogContent className="rounded-3xl border-none p-0 overflow-hidden max-w-lg">
                      <div className="bg-slate-900 p-8 text-white">
                        <DialogHeader>
                          <DialogTitle className="text-2xl font-black">Registrar Actividad</DialogTitle>
                          <DialogDescription className="text-slate-400">Completa los detalles del evento territorial.</DialogDescription>
                        </DialogHeader>
                      </div>
                      <div className="p-8">
                        <Form {...activityForm}><form onSubmit={activityForm.handleSubmit(data => createActivityMutation.mutate(data))} className="space-y-6">
                          <FormField control={activityForm.control} name="title" render={({field}) => (<FormItem><FormLabel className="font-bold text-slate-700">Título del Evento</FormLabel><FormControl><Input {...field} className="rounded-xl border-slate-200 focus:ring-blue-500"/></FormControl></FormItem>)}/>
                          <FormField control={activityForm.control} name="description" render={({field}) => (<FormItem><FormLabel className="font-bold text-slate-700">Descripción</FormLabel><FormControl><Textarea {...field} className="rounded-xl border-slate-200 min-h-[100px]"/></FormControl></FormItem>)}/>
                          <div className="grid grid-cols-2 gap-4">
                            <FormField control={activityForm.control} name="date" render={({field}) => (
                              <FormItem>
                                <FormLabel className="font-bold text-slate-700">Fecha</FormLabel>
                                <FormControl>
                                  <Input 
                                    type="date" 
                                    {...field} 
                                    className="rounded-xl border-slate-200"
                                    value={field.value ? (typeof field.value === 'string' ? field.value.split('T')[0] : (field.value instanceof Date ? field.value.toISOString().split('T')[0] : new Date(field.value).toISOString().split('T')[0])) : ''} 
                                    onChange={(e) => field.onChange(e.target.value)}
                                  />
                                </FormControl>
                              </FormItem>
                            )}/>
                            <FormField control={activityForm.control} name="imageUrl" render={({field}) => (<FormItem><FormLabel className="font-bold text-slate-700">Imagen</FormLabel><FormControl><Input {...field} placeholder="URL o subir archivo" className="rounded-xl border-slate-200"/></FormControl></FormItem>)}/>
                          </div>
                          <div className="p-4 bg-slate-50 rounded-2xl border border-dashed border-slate-300">
                            <Input type="file" className="bg-transparent border-none shadow-none cursor-pointer" onChange={(e) => handleFileUpload(e, (url) => activityForm.setValue("imageUrl", url))} />
                          </div>
                          <Button type="submit" className="w-full h-12 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-xl shadow-lg shadow-blue-200" disabled={createActivityMutation.isPending}>Crear Actividad</Button>
                        </form></Form>
                      </div>
                    </DialogContent>
                  </Dialog>
                </CardHeader>
                <CardContent className="p-7">
                  <div className="space-y-4">
                    {activities?.map(a => (
                      <div key={a.id} className="group p-4 bg-slate-50 hover:bg-white hover:shadow-xl transition-all duration-300 rounded-2xl border border-transparent hover:border-slate-100 flex justify-between items-center">
                        <div className="flex items-center gap-4">
                          <div className="w-12 h-12 rounded-xl bg-blue-100 flex items-center justify-center text-blue-600 font-bold">
                            {new Date(a.date).getDate()}
                          </div>
                          <div>
                            <p className="font-black text-slate-800 leading-tight">{a.title}</p>
                            <p className="text-xs font-bold text-slate-400 uppercase mt-1">{new Date(a.date).toLocaleDateString('es-ES', { month: 'long', year: 'numeric' })}</p>
                          </div>
                        </div>
                        <div className="flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                          <Dialog>
                            <DialogTrigger asChild>
                              <Button variant="ghost" size="icon" className="h-9 w-9 rounded-lg hover:bg-blue-50 text-blue-600" onClick={() => {
                                activityForm.reset({
                                  title: a.title,
                                  description: a.description,
                                  date: new Date(a.date).toISOString().split("T")[0],
                                  imageUrl: a.imageUrl || ""
                                });
                              }}>
                                <Pencil className="h-4 w-4" />
                              </Button>
                            </DialogTrigger>
                            <DialogContent className="rounded-3xl border-none p-0 overflow-hidden max-w-lg">
                              <div className="bg-slate-900 p-8 text-white">
                                <DialogHeader><DialogTitle className="text-2xl font-black">Editar Actividad</DialogTitle></DialogHeader>
                              </div>
                              <div className="p-8">
                                <Form {...activityForm}><form onSubmit={activityForm.handleSubmit(data => updateActivityMutation.mutate({ id: a.id, data }))} className="space-y-6">
                                  <FormField control={activityForm.control} name="title" render={({field}) => (<FormItem><FormLabel className="font-bold text-slate-700">Título</FormLabel><FormControl><Input {...field} className="rounded-xl"/></FormControl></FormItem>)}/>
                                  <FormField control={activityForm.control} name="description" render={({field}) => (<FormItem><FormLabel className="font-bold text-slate-700">Descripción</FormLabel><FormControl><Textarea {...field} className="rounded-xl min-h-[100px]"/></FormControl></FormItem>)}/>
                                  <FormField control={activityForm.control} name="date" render={({field}) => (
                                    <FormItem>
                                      <FormLabel className="font-bold text-slate-700">Fecha</FormLabel>
                                      <FormControl>
                                        <Input 
                                          type="date" 
                                          {...field} 
                                          className="rounded-xl"
                                          value={field.value ? (field.value instanceof Date ? field.value.toISOString().split('T')[0] : (typeof field.value === 'string' && field.value.includes('T') ? field.value.split('T')[0] : field.value)) : ''} 
                                          onChange={(e) => field.onChange(e.target.value)}
                                        />
                                      </FormControl>
                                    </FormItem>
                                  )}/>
                                  <Button type="submit" className="w-full h-12 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-xl shadow-lg" disabled={updateActivityMutation.isPending}>Actualizar</Button>
                                </form></Form>
                              </div>
                            </DialogContent>
                          </Dialog>
                          <Button variant="ghost" size="icon" className="h-9 w-9 rounded-lg hover:bg-red-50 text-red-500" onClick={() => deleteActivityMutation.mutate(a.id)} disabled={deleteActivityMutation.isPending}>
                            <Trash2 className="h-4 w-4" />
                          </Button>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              <Card className="bg-white shadow-xl border-none rounded-2xl overflow-hidden">
                <CardHeader className="border-b border-slate-50 p-7 flex flex-row items-center justify-between">
                  <div>
                    <CardTitle className="text-2xl font-black text-slate-800 tracking-tight">Noticias y Blog</CardTitle>
                    <CardDescription className="text-slate-500 font-medium">Comunicación oficial de campaña.</CardDescription>
                  </div>
                  <Dialog>
                    <DialogTrigger asChild>
                      <Button className="bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl shadow-lg shadow-emerald-200 transition-all active:scale-95">
                        <Plus className="h-4 w-4 mr-2"/> Nueva Noticia
                      </Button>
                    </DialogTrigger>
                    <DialogContent className="rounded-3xl border-none p-0 overflow-hidden max-w-lg">
                      <div className="bg-slate-900 p-8 text-white">
                        <DialogHeader>
                          <DialogTitle className="text-2xl font-black">Publicar Noticia</DialogTitle>
                          <DialogDescription className="text-slate-400">Informa a tus seguidores sobre los avances.</DialogDescription>
                        </DialogHeader>
                      </div>
                      <div className="p-8">
                        <Form {...newsForm}><form onSubmit={newsForm.handleSubmit(data => createNewsMutation.mutate(data))} className="space-y-6">
                          <FormField control={newsForm.control} name="title" render={({field}) => (<FormItem><FormLabel className="font-bold text-slate-700">Título</FormLabel><FormControl><Input {...field} className="rounded-xl border-slate-200"/></FormControl></FormItem>)}/>
                          <FormField control={newsForm.control} name="content" render={({field}) => (<FormItem><FormLabel className="font-bold text-slate-700">Contenido</FormLabel><FormControl><Textarea {...field} className="rounded-xl border-slate-200 min-h-[150px]"/></FormControl></FormItem>)}/>
                          <FormField control={newsForm.control} name="imageUrl" render={({field}) => (<FormItem><FormLabel className="font-bold text-slate-700">Imagen de Portada</FormLabel><FormControl><Input {...field} className="rounded-xl border-slate-200"/></FormControl></FormItem>)}/>
                          <Button type="submit" className="w-full h-12 bg-emerald-600 hover:bg-emerald-700 text-white font-bold rounded-xl shadow-lg shadow-emerald-200" disabled={createNewsMutation.isPending}>Publicar Ahora</Button>
                        </form></Form>
                      </div>
                    </DialogContent>
                  </Dialog>
                </CardHeader>
                <CardContent className="p-7">
                  <div className="space-y-4">
                    {news?.map(n => (
                      <div key={n.id} className="group p-4 bg-slate-50 hover:bg-white hover:shadow-xl transition-all duration-300 rounded-2xl border border-transparent hover:border-slate-100 flex justify-between items-center">
                        <div className="flex items-center gap-4">
                          <div className="w-14 h-14 rounded-xl overflow-hidden bg-slate-200">
                            {n.imageUrl ? (
                              <img src={n.imageUrl} alt={n.title} className="w-full h-full object-cover" />
                            ) : (
                              <div className="w-full h-full flex items-center justify-center text-slate-400"><Newspaper className="h-6 w-6"/></div>
                            )}
                          </div>
                          <div className="max-w-[200px] md:max-w-[300px]">
                            <p className="font-black text-slate-800 leading-tight truncate">{n.title}</p>
                            <p className="text-xs font-bold text-slate-400 mt-1 uppercase tracking-wider">{new Date(n.date).toLocaleDateString()}</p>
                          </div>
                        </div>
                        <div className="flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                          <Button variant="ghost" size="icon" className="h-9 w-9 rounded-lg hover:bg-emerald-50 text-emerald-600" onClick={() => {
                            newsForm.reset({ title: n.title, content: n.content, imageUrl: n.imageUrl || "" });
                          }}>
                            <Pencil className="h-4 w-4" />
                          </Button>
                          <Button variant="ghost" size="icon" className="h-9 w-9 rounded-lg hover:bg-red-50 text-red-500" onClick={() => deleteNewsMutation.mutate(n.id)} disabled={deleteNewsMutation.isPending}>
                            <Trash2 className="h-4 w-4" />
                          </Button>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              <Card className="xl:col-span-2 bg-white shadow-xl border-none rounded-2xl overflow-hidden">
                <CardHeader className="border-b border-slate-50 p-7 flex flex-row items-center justify-between">
                  <div>
                    <CardTitle className="text-2xl font-black text-slate-800 tracking-tight">Propuestas de Campaña</CardTitle>
                    <CardDescription className="text-slate-500 font-medium">Segmentación del plan de gobierno estratégico.</CardDescription>
                  </div>
                  <Dialog>
                    <DialogTrigger asChild>
                      <Button className="bg-purple-600 hover:bg-purple-700 text-white rounded-xl shadow-lg shadow-purple-200 transition-all active:scale-95">
                        <Plus className="h-4 w-4 mr-2"/> Añadir Propuesta
                      </Button>
                    </DialogTrigger>
                    <DialogContent className="rounded-3xl border-none p-0 overflow-hidden max-w-2xl">
                      <div className="bg-slate-900 p-8 text-white">
                        <DialogHeader>
                          <DialogTitle className="text-2xl font-black">Nueva Propuesta</DialogTitle>
                        </DialogHeader>
                      </div>
                      <div className="p-8">
                        <Form {...proposalForm}><form onSubmit={proposalForm.handleSubmit(data => createProposalMutation.mutate(data))} className="space-y-6">
                          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <FormField control={proposalForm.control} name="title" render={({field}) => (<FormItem><FormLabel className="font-bold">Título</FormLabel><FormControl><Input {...field} className="rounded-xl"/></FormControl></FormItem>)}/>
                            <FormField control={proposalForm.control} name="category" render={({field}) => (
                              <FormItem><FormLabel className="font-bold">Categoría</FormLabel>
                                <Select onValueChange={field.onChange} defaultValue={field.value}><FormControl><SelectTrigger className="rounded-xl"><SelectValue placeholder="Selecciona"/></SelectTrigger></FormControl>
                                  <SelectContent><SelectItem value="Salud">Salud</SelectItem><SelectItem value="Educación">Educación</SelectItem><SelectItem value="Infraestructura">Infraestructura</SelectItem><SelectItem value="Seguridad">Seguridad</SelectItem></SelectContent>
                                </Select>
                              </FormItem>
                            )}/>
                          </div>
                          <FormField control={proposalForm.control} name="problem" render={({field}) => (<FormItem><FormLabel className="font-bold">El Problema</FormLabel><FormControl><Textarea {...field} className="rounded-xl min-h-[80px]"/></FormControl></FormItem>)}/>
                          <FormField control={proposalForm.control} name="solution" render={({field}) => (<FormItem><FormLabel className="font-bold">Nuestra Solución</FormLabel><FormControl><Textarea {...field} className="rounded-xl min-h-[100px]"/></FormControl></FormItem>)}/>
                          <Button type="submit" className="w-full h-12 bg-purple-600 hover:bg-purple-700 text-white font-bold rounded-xl shadow-lg shadow-purple-200" disabled={createProposalMutation.isPending}>Guardar Propuesta</Button>
                        </form></Form>
                      </div>
                    </DialogContent>
                  </Dialog>
                </CardHeader>
                <CardContent className="p-7">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {proposals?.map(p => (
                      <div key={p.id} className="group p-5 bg-slate-50 hover:bg-white hover:shadow-xl transition-all duration-300 rounded-2xl border border-transparent hover:border-slate-100">
                        <div className="flex justify-between items-start mb-4">
                          <span className="px-3 py-1 bg-purple-100 text-purple-700 text-[10px] font-black uppercase tracking-widest rounded-full">{p.category}</span>
                          <div className="flex gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                            <Button variant="ghost" size="icon" className="h-8 w-8 rounded-lg text-slate-400 hover:text-purple-600" onClick={() => {
                              proposalForm.reset({ title: p.title, problem: p.problem, solution: p.solution, category: p.category });
                            }}><Pencil className="h-4 w-4"/></Button>
                            <Button variant="ghost" size="icon" className="h-8 w-8 rounded-lg text-slate-400 hover:text-red-500" onClick={() => deleteProposalMutation.mutate(p.id)} disabled={deleteProposalMutation.isPending}><Trash2 className="h-4 w-4"/></Button>
                          </div>
                        </div>
                        <h4 className="font-black text-slate-900 mb-2">{p.title}</h4>
                        <p className="text-sm text-slate-500 line-clamp-2 font-medium">{p.solution}</p>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="settings">
            <Card className="bg-white shadow-xl border-none rounded-2xl overflow-hidden max-w-4xl mx-auto">
              <CardHeader className="bg-slate-900 p-8 text-white">
                <CardTitle className="text-3xl font-black">Ajustes del Sitio Web</CardTitle>
                <CardDescription className="text-slate-400 text-lg">Personaliza la identidad visual y el contenido principal de tu campaña.</CardDescription>
              </CardHeader>
              <CardContent className="p-8">
                <Form {...homeForm}>
                  <form onSubmit={homeForm.handleSubmit(data => updateHomeContentMutation.mutate(data))} className="space-y-10">
                    <section className="space-y-6">
                      <div className="flex items-center gap-3 border-b border-slate-100 pb-2">
                        <Palette className="h-5 w-5 text-blue-600" />
                        <h3 className="text-xl font-black text-slate-800">Sección Hero Principal</h3>
                      </div>
                      <div className="grid grid-cols-1 gap-6">
                        <FormField
                          control={homeForm.control}
                          name="heroTitle"
                          render={({ field }) => (
                            <FormItem>
                              <FormLabel className="font-bold text-slate-700">Título de Impacto</FormLabel>
                              <FormControl><Input {...field} className="rounded-xl h-12 text-lg font-bold border-slate-200" /></FormControl>
                            </FormItem>
                          )}
                        />
                        <FormField
                          control={homeForm.control}
                          name="heroSubtitle"
                          render={({ field }) => (
                            <FormItem>
                              <FormLabel className="font-bold text-slate-700">Subtítulo Descriptivo</FormLabel>
                              <FormControl><Textarea {...field} className="rounded-xl min-h-[100px] border-slate-200" /></FormControl>
                            </FormItem>
                          )}
                        />
                      </div>
                    </section>

                    <section className="space-y-6">
                      <div className="flex items-center gap-3 border-b border-slate-100 pb-2">
                        <Flag className="h-5 w-5 text-emerald-600" />
                        <h3 className="text-xl font-black text-slate-800">Identidad Política</h3>
                      </div>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <FormField
                          control={homeForm.control}
                          name="allianceName"
                          render={({ field }) => (
                            <FormItem>
                              <FormLabel className="font-bold text-slate-700">Nombre del Partido</FormLabel>
                              <FormControl><Input {...field} className="rounded-xl h-12 border-slate-200" /></FormControl>
                            </FormItem>
                          )}
                        />
                        <FormField
                          control={homeForm.control}
                          name="allianceMovement"
                          render={({ field }) => (
                            <FormItem>
                              <FormLabel className="font-bold text-slate-700">Movimiento o Alianza</FormLabel>
                              <FormControl><Input {...field} className="rounded-xl h-12 border-slate-200" /></FormControl>
                            </FormItem>
                          )}
                        />
                      </div>
                    </section>

                    <section className="space-y-6">
                      <div className="flex items-center gap-3 border-b border-slate-100 pb-2">
                        <Image className="h-5 w-5 text-orange-600" />
                        <h3 className="text-xl font-black text-slate-800">Multimedia</h3>
                      </div>
                      <FormField
                        control={homeForm.control}
                        name="heroImage"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel className="font-bold text-slate-700">Imagen Hero (Fondo)</FormLabel>
                            <FormControl>
                              <div className="space-y-4">
                                <Input {...field} placeholder="URL de la imagen" className="rounded-xl border-slate-200" />
                                <div className="p-6 bg-slate-50 rounded-2xl border-2 border-dashed border-slate-200 flex flex-col items-center justify-center gap-2 group hover:border-blue-400 transition-colors">
                                  <Upload className="h-8 w-8 text-slate-400 group-hover:text-blue-500 transition-colors" />
                                  <p className="text-sm font-bold text-slate-500">Haz clic o arrastra para subir una nueva imagen</p>
                                  <Input type="file" accept="image/*" className="absolute inset-0 opacity-0 cursor-pointer" onChange={(e) => handleFileUpload(e, (url) => homeForm.setValue("heroImage", url))} />
                                </div>
                              </div>
                            </FormControl>
                          </FormItem>
                        )}
                      />
                    </section>

                    <Button type="submit" className="w-full h-14 bg-slate-900 hover:bg-slate-800 text-white text-lg font-black rounded-2xl shadow-2xl transition-all active:scale-[0.98]" disabled={updateHomeContentMutation.isPending}>
                      {updateHomeContentMutation.isPending ? <Loader2 className="animate-spin mr-2" /> : <Save className="mr-2 h-5 w-5" />}
                      Guardar Configuración Global
                    </Button>
                  </form>
                </Form>
              </CardContent>
            </Card>
          </TabsContent>
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Color de la Web</FormLabel>
                            <Select onValueChange={field.onChange} defaultValue={field.value}>
                              <FormControl>
                                <SelectTrigger>
                                  <SelectValue placeholder="Selecciona un color" />
                                </SelectTrigger>
                              </FormControl>
                              <SelectContent>
                                <SelectItem value="colorado">Colorado (Rojo)</SelectItem>
                                <SelectItem value="alianza">Alianza (Naranja)</SelectItem>
                              </SelectContent>
                            </Select>
                          </FormItem>
                        )}
                      />
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <FormField
                        control={homeForm.control}
                        name="candidateName"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Nombre del Candidato</FormLabel>
                            <FormControl>
                              <Input {...field} />
                            </FormControl>
                          </FormItem>
                        )}
                      />
                      <FormField
                        control={homeForm.control}
                        name="candidateRole"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Cargo del Candidato</FormLabel>
                            <FormControl>
                              <Input {...field} />
                            </FormControl>
                          </FormItem>
                        )}
                      />
                      <FormField
                        control={homeForm.control}
                        name="candidateListNumber"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Número de Lista (Eje: LISTA 1)</FormLabel>
                            <FormControl>
                              <Input {...field} placeholder="AL" />
                            </FormControl>
                          </FormItem>
                        )}
                      />
                    </div>

                    <FormField
                      control={homeForm.control}
                      name="candidateImage"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Imagen del Candidato (Foto en primer plano)</FormLabel>
                          <FormControl>
                            <div className="space-y-2">
                              <Input {...field} placeholder="URL de la imagen" />
                              <div className="flex items-center gap-4">
                                <Input type="file" accept="image/*" onChange={(e) => handleFileUpload(e, (url) => homeForm.setValue("candidateImage", url))} />
                                <Upload className="h-4 w-4 text-muted-foreground" />
                              </div>
                            </div>
                          </FormControl>
                        </FormItem>
                      )}
                    />

                    <FormField
                      control={homeForm.control}
                      name="transparencyText"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Texto de Transparencia (Rendición de Cuentas)</FormLabel>
                          <FormControl>
                            <Textarea {...field} />
                          </FormControl>
                        </FormItem>
                      )}
                    />

                    <Button type="submit" className="w-full bg-red-700" disabled={updateHomeContentMutation.isPending}>
                      {updateHomeContentMutation.isPending ? "Guardando..." : "Guardar Cambios"}
                    </Button>
                  </form>
                </Form>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </main>
    </div>
    </div>
  );
}

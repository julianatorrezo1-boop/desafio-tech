"use client";
import React, { useState, useEffect, useRef } from 'react';
import { 
  ArrowRight, 
  Database, 
  TrendingUp, 
  Zap,
  CheckCircle, 
  BarChart3, 
  Code2, 
  Building2,
  ChevronLeft,
  ShieldCheck,
  Globe,
  X,
  Calendar,
  Clock,
  ChevronRight,
  ChevronLeft as ChevronLeftIcon,
  Mail,
  Lock,
  Eye,
  EyeOff,
  Sparkles,
  MessageSquare,
  Send,
  Bot,
  Loader2,
  Copy,
  Check
} from 'lucide-react';

const DomeLanding = () => {
  const [activeProfile, setActiveProfile] = useState(null);
  const [showCalendar, setShowCalendar] = useState(false);
  const [showLogin, setShowLogin] = useState(false);
  const [showRegister, setShowRegister] = useState(false);
  const [selectedDate, setSelectedDate] = useState(null);
  const [bookingStep, setBookingStep] = useState('date');
  const [showPassword, setShowPassword] = useState(false);

  // --- AI / Gemini State ---
  const [showAiChat, setShowAiChat] = useState(false);
  const [aiInput, setAiInput] = useState('');
  const [aiLoading, setAiLoading] = useState(false);
  const [aiMessages, setAiMessages] = useState([
    { role: 'system', content: 'Hola, soy Dome AI ✨. Puedo ayudarte a generar código de integración, explicar nuestra API o analizar casos de uso. ¿En qué te ayudo hoy?' }
  ]);
  const messagesEndRef = useRef(null);

  const apiKey = ""; // API Key provided by execution environment

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [aiMessages, showAiChat]);

  // --- Gemini API Logic ---
  const callGemini = async (userQuery) => {
    try {
      const systemPrompt = `
        Eres Dome AI, el asistente técnico y de ventas de "Dome", una plataforma unificada de datos para mercados de predicción.
        
        Tus capacidades:
        1. Generar código de ejemplo (Python, JS, cURL) usando la ficticia "Dome Unified API".
        2. Explicar conceptos de mercados de predicción (arbitraje, order books, liquidez).
        3. Ayudar a analistas a entender cómo normalizamos datos.

        Tono: Profesional, conciso, orientado a desarrolladores y decisores técnicos.
        
        Si te piden código, usa este formato ficticio:
        import dome_api
        client = dome_api.Client(api_key="tu_key")
        # ... resto del código
      `;

      const response = await fetch(
        `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash-preview-09-2025:generateContent?key=${apiKey}`,
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            contents: [
              {
                role: "user",
                parts: [{ text: systemPrompt + "\n\nUser Query: " + userQuery }]
              }
            ],
            generationConfig: {
              temperature: 0.7,
              maxOutputTokens: 500,
            }
          }),
        }
      );

      const data = await response.json();
      
      if (data.error) {
        throw new Error(data.error.message);
      }

      return data.candidates?.[0]?.content?.parts?.[0]?.text || "Lo siento, no pude procesar eso.";
    } catch (error) {
      console.error("Gemini Error:", error);
      return "Hubo un error conectando con los servidores de IA. Por favor intenta de nuevo.";
    }
  };

  const handleAiSubmit = async (e) => {
    e.preventDefault();
    if (!aiInput.trim()) return;

    const userMsg = { role: 'user', content: aiInput };
    setAiMessages(prev => [...prev, userMsg]);
    setAiInput('');
    setAiLoading(true);

    const aiResponseText = await callGemini(userMsg.content);
    
    setAiMessages(prev => [...prev, { role: 'system', content: aiResponseText }]);
    setAiLoading(false);
  };

  // --- Existing Helper Functions ---

  const handleBack = () => {
    setActiveProfile(null);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const openCalendar = () => {
    setShowCalendar(true);
    setBookingStep('date');
    setSelectedDate(null);
  };

  const closeCalendar = () => {
    setShowCalendar(false);
  };

  const openLogin = () => {
    setShowRegister(false);
    setShowLogin(true);
  };

  const closeLogin = () => {
    setShowLogin(false);
  };

  const openRegister = () => {
    setShowLogin(false);
    setShowRegister(true);
  };

  const closeRegister = () => {
    setShowRegister(false);
  };

  const scrollToProfiles = () => {
    const section = document.getElementById('profiles-section');
    if (section) {
      section.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const profiles = [
    {
      id: 'startups',
      icon: <Building2 className="w-8 h-8" />,
      title: "Startups y Empresas B2B",
      shortDesc: "Equipos construyendo la próxima generación de productos financieros.",
      heroTitle: "Lanza tu producto en semanas, no meses",
      product: "Dome Unified API",
      productDesc: "Una sola conexión para acceder a todos los mercados globales. Elimina el mantenimiento de múltiples integraciones y enfócate en tu experiencia de usuario.",
      useCases: [
        { title: "Agregadores de Mercados", desc: "Muestra precios y probabilidades de múltiples fuentes en una sola interfaz." },
        { title: "Paneles de Control (Dashboards)", desc: "Construye herramientas visuales para tus clientes sin gestionar la infraestructura de datos." },
        { title: "Nuevas Verticales", desc: "Integra datos de predicción en tus aplicaciones existentes sin deuda técnica." }
      ],
      benefits: [
        "Ahorro del 80% en tiempo de ingeniería",
        "Infraestructura escalable desde el día 1",
        "Datos normalizados listos para UI",
        "Soporte enterprise dedicado"
      ],
      pricing: {
        starter: "Gratis",
        dev: "$49",
        pro: "$299"
      }
    },
    {
      id: 'analysts',
      icon: <BarChart3 className="w-8 h-8" />,
      title: "Analistas de Datos",
      shortDesc: "Investigadores que transforman datos crudos en insights accionables.",
      heroTitle: "La verdad del mercado, limpia y estructurada",
      product: "Dome Historical & Analytics",
      productDesc: "Accede a años de datos históricos limpios y estandarizados. Olvídate de limpiar CSVs desordenados; obtén datasets listos para tus modelos.",
      useCases: [
        { title: "Modelado Predictivo", desc: "Entrena modelos de ML con datos históricos de alta fidelidad." },
        { title: "Análisis de Sentimiento", desc: "Correlaciona eventos del mundo real con movimientos en los mercados de predicción." },
        { title: "Backtesting de Estrategias", desc: "Prueba tus hipótesis con datos precisos del pasado antes de arriesgar capital." }
      ],
      benefits: [
        "Datos históricos desde 2018",
        "Formatos compatibles (CSV, Parquet, JSON)",
        "Sin lagunas de información (No-gap data)",
        "Diccionario de datos unificado"
      ],
      pricing: {
        starter: "Gratis",
        dev: "$99",
        pro: "$499"
      }
    },
    {
      id: 'developers',
      icon: <Code2 className="w-8 h-8" />,
      title: "Developers y Traders",
      shortDesc: "Usuarios técnicos que exigen velocidad y automatización.",
      heroTitle: "Ejecución precisa a la velocidad de la luz",
      product: "Dome Real-Time Stream",
      productDesc: "La latencia más baja del mercado. Recibe actualizaciones de eventos y probabilidades en milisegundos para ejecutar tus bots con ventaja.",
      useCases: [
        { title: "Bots de Arbitraje", desc: "Detecta y capitaliza discrepancias de precios entre mercados al instante." },
        { title: "Trading Algorítmico", desc: "Automatiza entradas y salidas basadas en reglas complejas en tiempo real." },
        { title: "Monitoreo de Eventos", desc: "Webhooks y alertas personalizadas para cambios bruscos en probabilidades." }
      ],
      benefits: [
        "Latencia sub-50ms",
        "Websockets estables",
        "Documentación técnica de clase mundial",
        "Sandbox de pruebas ilimitado"
      ],
      pricing: {
        starter: "Gratis",
        dev: "$149",
        pro: "Personalizado"
      }
    }
  ];

  // --- Sub-components (Renters) ---

  const renderLoginModal = () => {
    if (!showLogin) return null;

    return (
      <div className="fixed inset-0 z-[70] flex items-center justify-center p-4 bg-[#0F0F14]/60 backdrop-blur-sm animate-in fade-in duration-200">
        <div className="bg-white rounded-2xl shadow-2xl w-full max-w-md overflow-hidden animate-in zoom-in-95 duration-200 relative">
          <button 
            onClick={closeLogin}
            className="absolute top-4 right-4 p-2 hover:bg-gray-100 rounded-full transition-colors text-gray-500 z-10"
          >
            <X className="w-5 h-5" />
          </button>
          
          <div className="p-8">
            <div className="text-center mb-8">
              <div className="w-12 h-12 bg-[#5B4DF6] rounded-xl flex items-center justify-center text-white mx-auto mb-4 shadow-lg shadow-[#5B4DF6]/20">
                <Zap size={24} fill="currentColor" />
              </div>
              <h2 className="text-2xl font-bold text-[#0F0F14]">Bienvenido de nuevo</h2>
              <p className="text-[#6B6E7A] mt-2 text-sm">Ingresa tus credenciales para acceder al dashboard</p>
            </div>

            <form className="space-y-5" onSubmit={(e) => e.preventDefault()}>
              <div>
                <label className="block text-sm font-medium text-[#0F0F14] mb-1.5">Email</label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                    <Mail className="h-5 w-5 text-gray-400" />
                  </div>
                  <input 
                    type="email" 
                    className="w-full pl-10 pr-3 py-2.5 rounded-lg border border-gray-200 focus:border-[#5B4DF6] focus:ring-2 focus:ring-[#5B4DF6]/10 outline-none transition-all" 
                    placeholder="nombre@empresa.com" 
                  />
                </div>
              </div>

              <div>
                <div className="flex items-center justify-between mb-1.5">
                  <label className="block text-sm font-medium text-[#0F0F14]">Contraseña</label>
                  <a href="#" className="text-xs font-medium text-[#5B4DF6] hover:text-[#4A3EDC]">¿Olvidaste tu contraseña?</a>
                </div>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                    <Lock className="h-5 w-5 text-gray-400" />
                  </div>
                  <input 
                    type={showPassword ? "text" : "password"} 
                    className="w-full pl-10 pr-10 py-2.5 rounded-lg border border-gray-200 focus:border-[#5B4DF6] focus:ring-2 focus:ring-[#5B4DF6]/10 outline-none transition-all" 
                    placeholder="••••••••" 
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute inset-y-0 right-0 pr-3 flex items-center text-gray-400 hover:text-gray-600"
                  >
                    {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                  </button>
                </div>
              </div>

              <button className="w-full py-3 bg-[#5B4DF6] text-white rounded-lg font-bold hover:bg-[#4A3EDC] transition-colors shadow-lg shadow-[#5B4DF6]/20 mt-2">
                Iniciar Sesión
              </button>
            </form>

            <div className="mt-8 text-center text-sm text-[#6B6E7A]">
              ¿No tienes una cuenta?{' '}
              <button onClick={() => { closeLogin(); scrollToProfiles(); }} className="text-[#5B4DF6] font-semibold hover:underline">
                Regístrate gratis
              </button>
            </div>
          </div>
          
          {/* Footer visual decor */}
          <div className="h-1.5 w-full bg-gradient-to-r from-[#5B4DF6] via-[#4A3EDC] to-[#5B4DF6]"></div>
        </div>
      </div>
    );
  };

  const renderRegisterModal = () => {
    if (!showRegister) return null;

    return (
      <div className="fixed inset-0 z-[70] flex items-center justify-center p-4 bg-[#0F0F14]/60 backdrop-blur-sm animate-in fade-in duration-200">
        <div className="bg-white rounded-2xl shadow-2xl w-full max-w-md overflow-hidden animate-in zoom-in-95 duration-200 relative">
          <button 
            onClick={closeRegister}
            className="absolute top-4 right-4 p-2 hover:bg-gray-100 rounded-full transition-colors text-gray-500 z-10"
          >
            <X className="w-5 h-5" />
          </button>
          
          <div className="p-8">
            <div className="text-center mb-8">
              <div className="w-12 h-12 bg-[#5B4DF6] rounded-xl flex items-center justify-center text-white mx-auto mb-4 shadow-lg shadow-[#5B4DF6]/20">
                <Zap size={24} fill="currentColor" />
              </div>
              <h2 className="text-2xl font-bold text-[#0F0F14]">Crea tu cuenta gratis</h2>
              <p className="text-[#6B6E7A] mt-2 text-sm">Comienza a construir con Dome hoy mismo</p>
            </div>

            <form className="space-y-5" onSubmit={(e) => e.preventDefault()}>
              <div>
                <label className="block text-sm font-medium text-[#0F0F14] mb-1.5">Nombre completo</label>
                <div className="relative">
                  <input 
                    type="text" 
                    className="w-full px-3 py-2.5 rounded-lg border border-gray-200 focus:border-[#5B4DF6] focus:ring-2 focus:ring-[#5B4DF6]/10 outline-none transition-all" 
                    placeholder="Tu nombre" 
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-[#0F0F14] mb-1.5">Email corporativo</label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                    <Mail className="h-5 w-5 text-gray-400" />
                  </div>
                  <input 
                    type="email" 
                    className="w-full pl-10 pr-3 py-2.5 rounded-lg border border-gray-200 focus:border-[#5B4DF6] focus:ring-2 focus:ring-[#5B4DF6]/10 outline-none transition-all" 
                    placeholder="nombre@empresa.com" 
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-[#0F0F14] mb-1.5">Contraseña</label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                    <Lock className="h-5 w-5 text-gray-400" />
                  </div>
                  <input 
                    type={showPassword ? "text" : "password"} 
                    className="w-full pl-10 pr-10 py-2.5 rounded-lg border border-gray-200 focus:border-[#5B4DF6] focus:ring-2 focus:ring-[#5B4DF6]/10 outline-none transition-all" 
                    placeholder="Crear contraseña" 
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute inset-y-0 right-0 pr-3 flex items-center text-gray-400 hover:text-gray-600"
                  >
                    {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                  </button>
                </div>
              </div>

              <button className="w-full py-3 bg-[#5B4DF6] text-white rounded-lg font-bold hover:bg-[#4A3EDC] transition-colors shadow-lg shadow-[#5B4DF6]/20 mt-2">
                Crear Cuenta
              </button>
            </form>

            <div className="mt-8 text-center text-sm text-[#6B6E7A]">
              ¿Ya tienes cuenta?{' '}
              <button onClick={openLogin} className="text-[#5B4DF6] font-semibold hover:underline">
                Inicia sesión
              </button>
            </div>
          </div>
          
          {/* Footer visual decor */}
          <div className="h-1.5 w-full bg-gradient-to-r from-[#5B4DF6] via-[#4A3EDC] to-[#5B4DF6]"></div>
        </div>
      </div>
    );
  };

  const renderCalendarModal = () => {
    if (!showCalendar) return null;

    const timeSlots = ["09:00", "09:30", "10:00", "11:30", "13:00", "14:30", "16:00"];
    const dates = [18, 19, 20, 21, 22, 25]; // Mock dates

    return (
      <div className="fixed inset-0 z-[60] flex items-center justify-center p-4 bg-[#0F0F14]/60 backdrop-blur-sm animate-in fade-in duration-200">
        <div className="bg-white rounded-2xl shadow-2xl w-full max-w-4xl overflow-hidden flex flex-col md:flex-row h-[600px] animate-in zoom-in-95 duration-200">
          
          {/* Sidebar Info */}
          <div className="md:w-1/3 bg-[#F5F6FA] p-8 border-r border-gray-100 flex flex-col">
            <div className="mb-6">
              <div className="w-10 h-10 bg-[#5B4DF6] rounded-lg flex items-center justify-center text-white mb-4">
                <Zap size={20} fill="currentColor" />
              </div>
              <h3 className="text-gray-500 font-medium text-sm mb-1">Dome Sales Team</h3>
              <h2 className="text-2xl font-bold text-[#0F0F14] mb-4">Llamada de Descubrimiento</h2>
              
              <div className="space-y-3 text-[#6B6E7A]">
                <div className="flex items-center gap-2">
                  <Clock className="w-5 h-5 text-[#5B4DF6]" />
                  <span>15 min</span>
                </div>
                <div className="flex items-center gap-2">
                  <Globe className="w-5 h-5 text-[#5B4DF6]" />
                  <span>Google Meet</span>
                </div>
              </div>
            </div>
            <div className="mt-auto">
              <p className="text-sm text-[#6B6E7A] leading-relaxed">
                Hablaremos sobre tus necesidades de datos y cómo Dome puede ayudarte a escalar. Sin compromiso.
              </p>
            </div>
          </div>

          {/* Main Booking Area */}
          <div className="flex-1 p-8 relative overflow-y-auto">
            <button 
              onClick={closeCalendar}
              className="absolute top-4 right-4 p-2 hover:bg-gray-100 rounded-full transition-colors text-gray-500"
            >
              <X className="w-6 h-6" />
            </button>

            {bookingStep === 'date' && (
              <div className="h-full flex flex-col">
                <h3 className="text-xl font-bold text-[#0F0F14] mb-6">Selecciona fecha y hora</h3>
                
                <div className="flex-1 flex flex-col md:flex-row gap-8">
                  {/* Calendar Grid Mock */}
                  <div className="flex-1">
                    <div className="flex items-center justify-between mb-4">
                      <span className="font-semibold text-[#0F0F14]">Octubre 2023</span>
                      <div className="flex gap-2">
                        <button className="p-1 hover:bg-gray-100 rounded"><ChevronLeftIcon className="w-5 h-5 text-gray-400" /></button>
                        <button className="p-1 hover:bg-gray-100 rounded"><ChevronRight className="w-5 h-5 text-gray-400" /></button>
                      </div>
                    </div>
                    <div className="grid grid-cols-7 gap-2 text-center text-sm mb-2">
                      <span className="text-gray-400 text-xs uppercase">Lu</span>
                      <span className="text-gray-400 text-xs uppercase">Ma</span>
                      <span className="text-gray-400 text-xs uppercase">Mi</span>
                      <span className="text-gray-400 text-xs uppercase">Ju</span>
                      <span className="text-gray-400 text-xs uppercase">Vi</span>
                      <span className="text-gray-400 text-xs uppercase">Sa</span>
                      <span className="text-gray-400 text-xs uppercase">Do</span>
                    </div>
                    <div className="grid grid-cols-7 gap-2">
                      {Array.from({length: 3}).map((_, i) => <div key={`empty-${i}`} className="p-2"></div>)}
                      {Array.from({length: 31}).map((_, i) => {
                        const day = i + 1;
                        const isAvailable = dates.includes(day);
                        const isSelected = selectedDate === day;
                        return (
                          <button
                            key={day}
                            disabled={!isAvailable}
                            onClick={() => setSelectedDate(day)}
                            className={`
                              p-2 rounded-full text-sm font-medium transition-all
                              ${isSelected ? 'bg-[#5B4DF6] text-white' : ''}
                              ${isAvailable && !isSelected ? 'text-[#0F0F14] hover:bg-[#5B4DF6]/10 text-[#5B4DF6] font-bold' : ''}
                              ${!isAvailable ? 'text-gray-300 cursor-default' : ''}
                            `}
                          >
                            {day}
                          </button>
                        )
                      })}
                    </div>
                  </div>

                  {/* Time Slots */}
                  <div className={`w-full md:w-48 transition-opacity duration-300 ${selectedDate ? 'opacity-100' : 'opacity-30 pointer-events-none'}`}>
                    <h4 className="font-semibold text-[#0F0F14] mb-4">
                      {selectedDate ? `Jueves ${selectedDate}` : 'Horarios'}
                    </h4>
                    <div className="space-y-2 max-h-[350px] overflow-y-auto pr-2">
                      {timeSlots.map((time) => (
                        <button
                          key={time}
                          onClick={() => setBookingStep('form')}
                          className="w-full py-3 px-4 rounded-lg border border-[#5B4DF6] text-[#5B4DF6] font-semibold hover:bg-[#5B4DF6] hover:text-white transition-all text-center"
                        >
                          {time}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            )}

            {bookingStep === 'form' && (
              <div className="h-full flex flex-col animate-in slide-in-from-right-8 duration-300">
                <button 
                  onClick={() => setBookingStep('date')}
                  className="flex items-center text-[#6B6E7A] hover:text-[#5B4DF6] mb-6 text-sm"
                >
                  <ChevronLeftIcon className="w-4 h-4 mr-1" /> Volver
                </button>
                <h3 className="text-xl font-bold text-[#0F0F14] mb-6">Ingresa tus datos</h3>
                <div className="space-y-4 max-w-md">
                  <div>
                    <label className="block text-sm font-medium text-[#0F0F14] mb-1">Nombre</label>
                    <input type="text" className="w-full p-3 rounded-lg border border-gray-200 focus:border-[#5B4DF6] outline-none transition-colors" placeholder="Tu nombre" />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-[#0F0F14] mb-1">Email corporativo</label>
                    <input type="email" className="w-full p-3 rounded-lg border border-gray-200 focus:border-[#5B4DF6] outline-none transition-colors" placeholder="nombre@empresa.com" />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-[#0F0F14] mb-1">Notas adicionales</label>
                    <textarea className="w-full p-3 rounded-lg border border-gray-200 focus:border-[#5B4DF6] outline-none transition-colors" rows="3" placeholder="¿Qué te gustaría discutir?"></textarea>
                  </div>
                  <button 
                    onClick={() => setBookingStep('success')}
                    className="w-full py-3 bg-[#5B4DF6] text-white rounded-lg font-bold hover:bg-[#4A3EDC] transition-colors mt-4"
                  >
                    Confirmar Reunión
                  </button>
                </div>
              </div>
            )}

            {bookingStep === 'success' && (
              <div className="h-full flex flex-col items-center justify-center text-center animate-in zoom-in-95 duration-300">
                <div className="w-16 h-16 bg-green-100 text-green-600 rounded-full flex items-center justify-center mb-6">
                  <CheckCircle className="w-8 h-8" />
                </div>
                <h3 className="text-2xl font-bold text-[#0F0F14] mb-2">¡Reunión Confirmada!</h3>
                <p className="text-[#6B6E7A] max-w-xs mb-8">
                  Te hemos enviado una invitación de calendario a tu correo electrónico.
                </p>
                <button 
                  onClick={closeCalendar}
                  className="px-6 py-2 border border-gray-200 text-[#0F0F14] rounded-lg font-semibold hover:bg-gray-50"
                >
                  Cerrar
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    );
  };

  const renderAiChatWidget = () => (
    <div className={`fixed bottom-6 right-6 z-[80] flex flex-col items-end`}>
      {/* Chat Window */}
      {showAiChat && (
        <div className="bg-white rounded-2xl shadow-2xl border border-[#5B4DF6]/20 w-80 sm:w-96 h-[500px] mb-4 overflow-hidden flex flex-col animate-in slide-in-from-bottom-10 zoom-in-95 duration-300">
          {/* Header */}
          <div className="bg-gradient-to-r from-[#5B4DF6] to-[#4A3EDC] p-4 flex items-center justify-between text-white shrink-0">
            <div className="flex items-center gap-2">
              <div className="bg-white/20 p-1.5 rounded-lg">
                <Sparkles size={16} className="text-white" />
              </div>
              <div>
                <h3 className="font-bold text-sm">Dome AI Copilot</h3>
                <span className="flex items-center gap-1 text-[10px] opacity-80">
                  <span className="w-1.5 h-1.5 rounded-full bg-green-400 animate-pulse"></span>
                  Online - Powered by Gemini
                </span>
              </div>
            </div>
            <button 
              onClick={() => setShowAiChat(false)}
              className="hover:bg-white/20 p-1 rounded-full transition-colors"
            >
              <X size={18} />
            </button>
          </div>

          {/* Messages Area */}
          <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-[#F5F6FA]">
            {aiMessages.map((msg, idx) => (
              <div 
                key={idx} 
                className={`flex gap-3 ${msg.role === 'user' ? 'flex-row-reverse' : ''}`}
              >
                <div className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 ${
                  msg.role === 'user' ? 'bg-[#0F0F14] text-white' : 'bg-[#5B4DF6]/10 text-[#5B4DF6]'
                }`}>
                  {msg.role === 'user' ? <Check size={14} /> : <Bot size={16} />}
                </div>
                <div className={`p-3 rounded-2xl text-sm leading-relaxed max-w-[85%] ${
                  msg.role === 'user' 
                    ? 'bg-[#0F0F14] text-white rounded-tr-none' 
                    : 'bg-white border border-gray-100 text-[#0F0F14] rounded-tl-none shadow-sm'
                }`}>
                  <div className="whitespace-pre-wrap">{msg.content}</div>
                </div>
              </div>
            ))}
            {aiLoading && (
              <div className="flex gap-3">
                <div className="w-8 h-8 rounded-full bg-[#5B4DF6]/10 text-[#5B4DF6] flex items-center justify-center shrink-0">
                  <Bot size={16} />
                </div>
                <div className="bg-white border border-gray-100 p-3 rounded-2xl rounded-tl-none shadow-sm flex items-center gap-2">
                  <Loader2 size={16} className="animate-spin text-[#5B4DF6]" />
                  <span className="text-xs text-gray-400">Generando respuesta...</span>
                </div>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          {/* Input Area */}
          <div className="p-3 bg-white border-t border-gray-100 shrink-0">
            {aiMessages.length === 1 && (
              <div className="flex gap-2 overflow-x-auto pb-3 mb-2 no-scrollbar">
                <button 
                  onClick={() => setAiInput("Genera un script Python para obtener mercados")}
                  className="whitespace-nowrap px-3 py-1.5 bg-[#5B4DF6]/5 text-[#5B4DF6] text-xs font-medium rounded-full hover:bg-[#5B4DF6]/10 transition-colors border border-[#5B4DF6]/20"
                >
                  💻 Python Script
                </button>
                <button 
                  onClick={() => setAiInput("¿Qué es arbitraje en mercados de predicción?")}
                  className="whitespace-nowrap px-3 py-1.5 bg-[#5B4DF6]/5 text-[#5B4DF6] text-xs font-medium rounded-full hover:bg-[#5B4DF6]/10 transition-colors border border-[#5B4DF6]/20"
                >
                  📈 Explicar Arbitraje
                </button>
              </div>
            )}
            <form onSubmit={handleAiSubmit} className="flex gap-2 relative">
              <input
                type="text"
                value={aiInput}
                onChange={(e) => setAiInput(e.target.value)}
                placeholder="Pregunta a Dome AI..."
                className="flex-1 bg-[#F5F6FA] text-[#0F0F14] text-sm rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-[#5B4DF6]/20 border border-transparent focus:border-[#5B4DF6]/30 transition-all placeholder:text-gray-400"
              />
              <button 
                type="submit" 
                disabled={!aiInput.trim() || aiLoading}
                className="bg-[#5B4DF6] text-white p-3 rounded-xl hover:bg-[#4A3EDC] disabled:opacity-50 disabled:cursor-not-allowed transition-colors shadow-lg shadow-[#5B4DF6]/20"
              >
                {aiLoading ? <Loader2 size={18} className="animate-spin" /> : <Send size={18} />}
              </button>
            </form>
          </div>
        </div>
      )}

      {/* Floating Toggle Button */}
      <button
        onClick={() => setShowAiChat(!showAiChat)}
        className={`group flex items-center gap-2 bg-[#0F0F14] text-white p-4 rounded-full shadow-2xl hover:bg-[#5B4DF6] transition-all duration-300 z-[80] relative ${showAiChat ? 'rotate-90 scale-0 opacity-0 absolute' : 'scale-100 opacity-100'}`}
      >
        <Sparkles className="w-6 h-6 animate-pulse" />
        <span className="max-w-0 overflow-hidden group-hover:max-w-xs transition-all duration-500 ease-in-out whitespace-nowrap font-medium pr-0 group-hover:pr-2">
          Ask AI
        </span>
      </button>

      {/* Close button replacement when open (for nicer transition) */}
      {showAiChat && (
        <button
          onClick={() => setShowAiChat(false)}
          className="bg-[#5B4DF6] text-white p-4 rounded-full shadow-2xl hover:bg-[#4A3EDC] transition-all duration-300 z-[80]"
        >
          <X className="w-6 h-6" />
        </button>
      )}
    </div>
  );

  const renderProfileView = () => {
    const data = profiles.find(p => p.id === activeProfile);
    
    return (
      <div className="animate-in fade-in slide-in-from-bottom-4 duration-500">
        {/* Navigation Back */}
        <div className="container mx-auto px-6 py-8">
          <button 
            onClick={handleBack}
            className="flex items-center text-[#6B6E7A] hover:text-[#5B4DF6] transition-colors font-medium mb-8"
          >
            <ChevronLeft className="w-5 h-5 mr-1" />
            Volver a la selección
          </button>

          {/* Dedicated Hero */}
          <div className="text-center max-w-4xl mx-auto mb-16">
            <span className="inline-block px-4 py-1.5 rounded-full bg-[#5B4DF6]/10 text-[#5B4DF6] font-semibold text-sm mb-6">
              Solución para {data.title}
            </span>
            <h2 className="text-4xl md:text-5xl font-bold text-[#0F0F14] mb-6 tracking-tight leading-tight">
              {data.heroTitle}
            </h2>
            <p className="text-xl text-[#6B6E7A] max-w-2xl mx-auto">
              {data.productDesc}
            </p>
          </div>

          {/* Main Product Feature */}
          <div className="bg-white rounded-2xl shadow-xl border border-gray-100 p-8 md:p-12 mb-16 flex flex-col md:flex-row items-center gap-12">
            <div className="flex-1">
              <h3 className="text-2xl font-bold text-[#0F0F14] mb-4 flex items-center gap-3">
                <div className="p-2 bg-[#F5F6FA] rounded-lg text-[#5B4DF6]">
                  {data.icon}
                </div>
                {data.product}
              </h3>
              <p className="text-[#6B6E7A] mb-8 text-lg leading-relaxed">
                Hemos abstraído la complejidad de conectar con múltiples exchanges. 
                Dome te entrega una estructura de datos canónica, permitiéndote consumir información como si fuera una sola fuente global.
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {data.benefits.map((benefit, idx) => (
                  <div key={idx} className="flex items-start gap-3">
                    <CheckCircle className="w-5 h-5 text-[#5B4DF6] flex-shrink-0 mt-0.5" />
                    <span className="text-[#0F0F14] font-medium">{benefit}</span>
                  </div>
                ))}
              </div>
            </div>
            <div className="flex-1 w-full bg-[#F5F6FA] rounded-xl p-6 border border-gray-200 min-h-[300px] flex items-center justify-center relative overflow-hidden group">
              <div className="absolute inset-0 bg-gradient-to-br from-[#5B4DF6]/5 to-transparent"></div>
               {/* Visual abstraction of the dashboard/code */}
               <div className="bg-white shadow-lg rounded-lg p-4 w-full max-w-sm relative z-10 transform transition-transform group-hover:scale-105 duration-300">
                 <div className="flex items-center gap-2 mb-4 border-b pb-2">
                   <div className="w-3 h-3 rounded-full bg-red-400"></div>
                   <div className="w-3 h-3 rounded-full bg-yellow-400"></div>
                   <div className="w-3 h-3 rounded-full bg-green-400"></div>
                 </div>
                 <div className="space-y-3">
                   <div className="h-2 bg-gray-100 rounded w-3/4"></div>
                   <div className="h-2 bg-gray-100 rounded w-full"></div>
                   <div className="h-2 bg-gray-100 rounded w-5/6"></div>
                   <div className="flex gap-2 mt-4">
                     <div className="h-8 bg-[#5B4DF6]/10 rounded w-1/3"></div>
                     <div className="h-8 bg-[#5B4DF6] rounded w-1/3 ml-auto"></div>
                   </div>
                 </div>
               </div>
            </div>
          </div>

          {/* Use Cases */}
          <div className="mb-20">
            <h3 className="text-3xl font-bold text-[#0F0F14] text-center mb-10">Casos de Uso Reales</h3>
            <div className="grid md:grid-cols-3 gap-6">
              {data.useCases.map((useCase, idx) => (
                <div key={idx} className="bg-white p-8 rounded-xl border border-gray-100 hover:shadow-lg transition-shadow duration-300">
                  <div className="w-12 h-12 bg-[#F5F6FA] rounded-full flex items-center justify-center text-[#5B4DF6] mb-6 font-bold text-xl">
                    {idx + 1}
                  </div>
                  <h4 className="text-xl font-bold text-[#0F0F14] mb-3">{useCase.title}</h4>
                  <p className="text-[#6B6E7A] leading-relaxed">
                    {useCase.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Pricing Abstract */}
          <div className="mb-20">
            <h3 className="text-3xl font-bold text-[#0F0F14] text-center mb-4">Planes Flexibles</h3>
            <p className="text-center text-[#6B6E7A] mb-12">Escala tu uso según tus necesidades. Sin contratos forzosos.</p>
            
            <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
              {/* Free */}
              <div className="bg-white p-8 rounded-2xl border border-gray-200">
                <h4 className="font-semibold text-[#6B6E7A] mb-2">Básico</h4>
                <div className="text-4xl font-bold text-[#0F0F14] mb-6">{data.pricing.starter}<span className="text-lg font-normal text-[#6B6E7A]">/mes</span></div>
                <ul className="space-y-3 mb-8">
                  <li className="flex gap-2 text-sm text-[#0F0F14]"><CheckCircle className="w-4 h-4 text-green-500" /> Acceso limitado a la API</li>
                  <li className="flex gap-2 text-sm text-[#0F0F14]"><CheckCircle className="w-4 h-4 text-green-500" /> Datos con 15min delay</li>
                </ul>
                <button 
                  onClick={openRegister}
                  className="w-full py-3 rounded-lg border-2 border-[#5B4DF6] text-[#5B4DF6] font-semibold hover:bg-[#5B4DF6]/5 transition-colors"
                >
                  Empezar Gratis
                </button>
              </div>

              {/* Developer */}
              <div className="bg-[#0F0F14] p-8 rounded-2xl border border-[#0F0F14] relative transform md:-translate-y-4 shadow-2xl">
                <div className="absolute top-0 right-0 bg-[#5B4DF6] text-white text-xs font-bold px-3 py-1 rounded-bl-lg rounded-tr-lg">POPULAR</div>
                <h4 className="font-semibold text-gray-400 mb-2">Developer</h4>
                <div className="text-4xl font-bold text-white mb-6">{data.pricing.dev}<span className="text-lg font-normal text-gray-500">/mes</span></div>
                <ul className="space-y-3 mb-8">
                  <li className="flex gap-2 text-sm text-gray-200"><CheckCircle className="w-4 h-4 text-[#5B4DF6]" /> API Ilimitada</li>
                  <li className="flex gap-2 text-sm text-gray-200"><CheckCircle className="w-4 h-4 text-[#5B4DF6]" /> Tiempo Real (Websockets)</li>
                  <li className="flex gap-2 text-sm text-gray-200"><CheckCircle className="w-4 h-4 text-[#5B4DF6]" /> Soporte prioritario</li>
                </ul>
                <button 
                  onClick={openRegister}
                  className="w-full py-3 rounded-lg bg-[#5B4DF6] text-white font-semibold hover:bg-[#4A3EDC] transition-colors"
                >
                  Crear Cuenta
                </button>
              </div>

              {/* Pro */}
              <div className="bg-white p-8 rounded-2xl border border-gray-200">
                <h4 className="font-semibold text-[#6B6E7A] mb-2">Enterprise</h4>
                <div className="text-4xl font-bold text-[#0F0F14] mb-6">{data.pricing.pro}<span className="text-lg font-normal text-[#6B6E7A]">/mes</span></div>
                <ul className="space-y-3 mb-8">
                  <li className="flex gap-2 text-sm text-[#0F0F14]"><CheckCircle className="w-4 h-4 text-green-500" /> Todo lo de Developer</li>
                  <li className="flex gap-2 text-sm text-[#0F0F14]"><CheckCircle className="w-4 h-4 text-green-500" /> SLAs garantizados</li>
                  <li className="flex gap-2 text-sm text-[#0F0F14]"><CheckCircle className="w-4 h-4 text-green-500" /> Soluciones custom</li>
                </ul>
                <button 
                  onClick={openCalendar}
                  className="w-full py-3 rounded-lg border border-gray-200 text-[#0F0F14] font-semibold hover:bg-gray-50 transition-colors"
                >
                  Contactar Ventas
                </button>
              </div>
            </div>
          </div>

          {/* Sticky CTA */}
          <div className="bg-[#5B4DF6] rounded-2xl p-10 text-center text-white relative overflow-hidden">
            <div className="relative z-10">
              <h2 className="text-3xl font-bold mb-4">¿Listo para construir con Dome?</h2>
              <p className="mb-8 opacity-90 max-w-xl mx-auto">Únete a cientos de desarrolladores y empresas que ya confían en nuestra infraestructura.</p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <button 
                  onClick={openRegister}
                  className="px-8 py-3 bg-white text-[#5B4DF6] rounded-lg font-bold hover:bg-gray-100 transition-colors shadow-lg"
                >
                  Crear Cuenta Gratis
                </button>
                <button className="px-8 py-3 bg-transparent border-2 border-white text-white rounded-lg font-bold hover:bg-white/10 transition-colors">
                  Ver Documentación
                </button>
              </div>
            </div>
            {/* Background decoration */}
            <div className="absolute top-0 left-0 w-full h-full opacity-10 pointer-events-none">
              <svg className="h-full w-full" viewBox="0 0 100 100" preserveAspectRatio="none">
                <path d="M0 100 C 20 0 50 0 100 100 Z" fill="white" />
              </svg>
            </div>
          </div>
        </div>
      </div>
    );
  };

  return (
    <div className="min-h-screen bg-[#FFFFFF] font-sans text-[#0F0F14]">
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&display=swap');
        body { font-family: 'Inter', sans-serif; }
        .no-scrollbar::-webkit-scrollbar { display: none; }
        .no-scrollbar { -ms-overflow-style: none; scrollbar-width: none; }
      `}</style>
      
      {/* AI Chat Widget */}
      {renderAiChatWidget()}
      
      {/* Calendar Modal */}
      {renderCalendarModal()}
      
      {/* Login Modal */}
      {renderLoginModal()}

      {/* Register Modal */}
      {renderRegisterModal()}

      {/* Navbar */}
      <nav className="fixed w-full z-50 bg-white/80 backdrop-blur-md border-b border-gray-100">
        <div className="container mx-auto px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2 font-bold text-2xl tracking-tighter text-[#0F0F14]">
            <div className="w-8 h-8 bg-[#5B4DF6] rounded-lg flex items-center justify-center text-white">
              <Zap size={20} fill="currentColor" />
            </div>
            Dome
          </div>
          <div className="hidden md:flex items-center gap-8 text-sm font-medium text-[#6B6E7A]">
            <a href="#" className="hover:text-[#5B4DF6] transition-colors">Productos</a>
            <a href="#" className="hover:text-[#5B4DF6] transition-colors">Docs</a>
            <a href="#" className="hover:text-[#5B4DF6] transition-colors">Precios</a>
          </div>
          <div className="flex items-center gap-4">
            <button 
              onClick={openLogin}
              className="text-[#0F0F14] font-medium text-sm hover:text-[#5B4DF6] hidden sm:block"
            >
              Iniciar Sesión
            </button>
            <button 
              onClick={openRegister}
              className="bg-[#0F0F14] text-white px-5 py-2 rounded-lg text-sm font-semibold hover:bg-[#5B4DF6] transition-all duration-300 shadow-md hover:shadow-lg"
            >
              Crear Cuenta
            </button>
          </div>
        </div>
      </nav>

      {/* Main Content Area */}
      <div className="pt-24 pb-12">
        {!activeProfile ? (
          <>
            {/* Hero Section */}
            <section className="container mx-auto px-6 py-16 md:py-24 text-center max-w-5xl">
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#F5F6FA] text-[#5B4DF6] text-xs font-bold uppercase tracking-wide mb-8 border border-gray-200">
                <span className="w-2 h-2 rounded-full bg-[#5B4DF6] animate-pulse"></span>
                La infraestructura del futuro
              </div>
              
              <h1 className="text-5xl md:text-7xl font-bold text-[#0F0F14] mb-8 leading-tight tracking-tight">
                Centraliza datos. Reduce complejidad. <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#5B4DF6] to-[#4A3EDC]">Toma mejores decisiones.</span>
              </h1>
              
              <p className="text-xl md:text-2xl text-[#6B6E7A] mb-12 max-w-3xl mx-auto leading-relaxed font-light">
                Olvídate de integrar docenas de APIs fragmentadas. Dome centraliza, limpia y estandariza los datos para que tú tomes <span className="text-[#0F0F14] font-medium">decisiones inteligentes</span> al instante.
              </p>

              <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-20">
                <button 
                  onClick={scrollToProfiles}
                  className="w-full sm:w-auto px-8 py-4 bg-[#5B4DF6] text-white rounded-xl font-bold text-lg shadow-xl shadow-[#5B4DF6]/20 hover:shadow-2xl hover:bg-[#4A3EDC] hover:-translate-y-1 transition-all duration-300 flex items-center justify-center gap-2"
                >
                  Empezar ahora <ArrowRight className="w-5 h-5" />
                </button>
                <button 
                  onClick={openCalendar}
                  className="w-full sm:w-auto px-8 py-4 bg-white border border-gray-200 text-[#0F0F14] rounded-xl font-bold text-lg hover:bg-gray-50 transition-colors"
                >
                  Contactar Ventas
                </button>
              </div>

              {/* Social Proof / Logos */}
              <div className="border-t border-gray-100 pt-12">
                <p className="text-sm text-[#6B6E7A] font-medium mb-6 uppercase tracking-widest">
                  Infraestructura confiable para equipos modernos
                </p>
                <div className="flex flex-wrap justify-center gap-8 md:gap-16 opacity-40 grayscale">
                   {/* Placeholder logos using text for demo purposes */}
                   <div className="font-bold text-xl flex items-center gap-2"><Globe className="w-5 h-5"/> GlobalMarkets</div>
                   <div className="font-bold text-xl flex items-center gap-2"><ShieldCheck className="w-5 h-5"/> SecureTrade</div>
                   <div className="font-bold text-xl flex items-center gap-2"><Database className="w-5 h-5"/> DataFlow</div>
                   <div className="font-bold text-xl flex items-center gap-2"><TrendingUp className="w-5 h-5"/> AlphaFind</div>
                </div>
              </div>
            </section>

            {/* Segment Selector Section */}
            <section id="profiles-section" className="bg-[#F5F6FA] py-24 border-t border-gray-200">
              <div className="container mx-auto px-6">
                <div className="text-center mb-16">
                  <h2 className="text-3xl md:text-4xl font-bold text-[#0F0F14] mb-4">¿Qué quieres construir hoy?</h2>
                  <p className="text-[#6B6E7A] text-lg">Selecciona tu perfil para ver cómo Dome potencia tu trabajo.</p>
                </div>

                <div className="grid md:grid-cols-3 gap-6 max-w-6xl mx-auto">
                  {profiles.map((profile) => (
                    <button
                      key={profile.id}
                      onClick={() => {
                        setActiveProfile(profile.id);
                        window.scrollTo({ top: 100, behavior: 'smooth' });
                      }}
                      className="group bg-white p-8 rounded-2xl shadow-sm hover:shadow-xl border border-gray-200 hover:border-[#5B4DF6]/30 transition-all duration-300 text-left relative overflow-hidden"
                    >
                      <div className="absolute top-0 right-0 p-4 opacity-0 group-hover:opacity-100 transition-opacity text-[#5B4DF6]">
                        <ArrowRight className="w-6 h-6 transform -rotate-45 group-hover:rotate-0 transition-transform duration-300" />
                      </div>
                      
                      <div className="w-14 h-14 bg-[#F5F6FA] rounded-xl flex items-center justify-center text-[#0F0F14] group-hover:bg-[#5B4DF6] group-hover:text-white transition-colors mb-6">
                        {profile.icon}
                      </div>
                      
                      <h3 className="text-xl font-bold text-[#0F0F14] mb-3 group-hover:text-[#5B4DF6] transition-colors">
                        {profile.title}
                      </h3>
                      <p className="text-[#6B6E7A] leading-relaxed">
                        {profile.shortDesc}
                      </p>
                    </button>
                  ))}
                </div>
              </div>
            </section>
          </>
        ) : (
          renderProfileView()
        )}
      </div>

      {/* Footer */}
      <footer className="bg-[#0F0F14] text-white py-16 border-t border-gray-800">
        <div className="container mx-auto px-6">
          <div className="grid md:grid-cols-4 gap-12 mb-12">
            <div className="col-span-1 md:col-span-1">
              <div className="flex items-center gap-2 font-bold text-2xl tracking-tighter mb-6">
                <div className="w-8 h-8 bg-[#5B4DF6] rounded-lg flex items-center justify-center text-white">
                  <Zap size={20} fill="currentColor" />
                </div>
                Dome
              </div>
              <p className="text-gray-400 text-sm leading-relaxed">
                El estándar global para datos de mercados de predicción. Construido para desarrolladores, diseñado para escalabilidad.
              </p>
            </div>
            
            <div>
              <h4 className="font-bold mb-4 text-gray-200">Producto</h4>
              <ul className="space-y-2 text-gray-400 text-sm">
                <li><a href="#" className="hover:text-[#5B4DF6]">Unified API</a></li>
                <li><a href="#" className="hover:text-[#5B4DF6]">Datos Históricos</a></li>
                <li><a href="#" className="hover:text-[#5B4DF6]">Websockets</a></li>
                <li><a href="#" className="hover:text-[#5B4DF6]">Estado del servicio</a></li>
              </ul>
            </div>
            
            <div>
              <h4 className="font-bold mb-4 text-gray-200">Recursos</h4>
              <ul className="space-y-2 text-gray-400 text-sm">
                <li><a href="#" className="hover:text-[#5B4DF6]">Documentación</a></li>
                <li><a href="#" className="hover:text-[#5B4DF6]">Guías de integración</a></li>
                <li><a href="#" className="hover:text-[#5B4DF6]">Blog de Ingeniería</a></li>
                <li><a href="#" className="hover:text-[#5B4DF6]">Comunidad</a></li>
              </ul>
            </div>
            
            <div>
              <h4 className="font-bold mb-4 text-gray-200">Legal</h4>
              <ul className="space-y-2 text-gray-400 text-sm">
                <li><a href="#" className="hover:text-[#5B4DF6]">Privacidad</a></li>
                <li><a href="#" className="hover:text-[#5B4DF6]">Términos de servicio</a></li>
                <li><a href="#" className="hover:text-[#5B4DF6]">Seguridad</a></li>
              </ul>
            </div>
          </div>
          <div className="pt-8 border-t border-gray-800 text-center text-gray-500 text-sm">
            © {new Date().getFullYear()} Dome API. Todos los derechos reservados.
          </div>
        </div>
      </footer>
    </div>
  );
};

export default DomeLanding;
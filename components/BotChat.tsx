"use client";

import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Send, MessageCircle, CheckCircle2 } from "lucide-react";

type Mensaje = {
  tipo: "bot" | "user";
  texto: string;
  opciones?: string[];
};

type Paso = "saludo" | "servicio" | "urgencia" | "fecha" | "hora" | "nombre" | "telefono" | "confirmar" | "exito";

export default function BotChat() {
  const [mensajes, setMensajes] = useState<Mensaje[]>([]);
  const [paso, setPaso] = useState<Paso>("saludo");
  const [input, setInput] = useState("");
  const [escribiendo, setEscribiendo] = useState(false);
  const [datos, setDatos] = useState({
    servicio: "",
    urgencia: "",
    fecha: "",
    hora: "",
    nombre: "",
    telefono: "",
  });
  const chatRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setTimeout(() => {
      addBotMessage(
        "Hola! Soy Aura, tu asistente virtual de Aurora Dental. Estoy aqui 24/7 para ayudarte. Que tipo de consulta necesitas?",
        ["Limpieza dental", "Ortodoncia", "Implantes", "Urgencia / Dolor", "Otro"]
      );
    }, 800);
  }, []);

  useEffect(() => {
    chatRef.current?.scrollTo({ top: chatRef.current.scrollHeight, behavior: "smooth" });
  }, [mensajes, escribiendo]);

  const addBotMessage = (texto: string, opciones?: string[]) => {
    setEscribiendo(true);
    setTimeout(() => {
      setEscribiendo(false);
      setMensajes(prev => [...prev, { tipo: "bot", texto, opciones }]);
    }, 1200);
  };

  const addUserMessage = (texto: string) => {
    setMensajes(prev => [...prev, { tipo: "user", texto }]);
  };

  const handleOpcion = (opcion: string) => {
    addUserMessage(opcion);

    switch (paso) {
      case "saludo":
        setDatos(d => ({ ...d, servicio: opcion }));
        setPaso("urgencia");
        addBotMessage("Perfecto. Tu consulta es urgente?", ["Si, tengo dolor", "No, es de rutina"]);
        break;
      case "urgencia":
        setDatos(d => ({ ...d, urgencia: opcion }));
        setPaso("fecha");
        if (opcion.includes("Si")) {
          addBotMessage("Entiendo, vamos a buscarte la cita mas cercana. Cuando te viene mejor?", ["Hoy mismo", "Manana", "Esta semana"]);
        } else {
          addBotMessage("Genial. Que dia prefieres venir?", ["Esta semana", "Proxima semana", "En 2 semanas"]);
        }
        break;
      case "fecha":
        setDatos(d => ({ ...d, fecha: opcion }));
        setPaso("hora");
        addBotMessage("En que franja horaria te viene mejor?", ["Manana (9-13h)", "Tarde (16-20h)", "Sabado manana"]);
        break;
      case "hora":
        setDatos(d => ({ ...d, hora: opcion }));
        setPaso("nombre");
        addBotMessage("Genial. Cual es tu nombre completo?");
        break;
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim()) return;

    addUserMessage(input);
    const valor = input.trim();
    setInput("");

    if (paso === "nombre") {
      setDatos(d => ({ ...d, nombre: valor }));
      setPaso("telefono");
      addBotMessage(`Encantada, ${valor.split(" ")[0]}. Me das tu telefono para confirmar la cita?`);
    } else if (paso === "telefono") {
      setDatos(d => ({ ...d, telefono: valor }));
      setPaso("confirmar");
      setTimeout(() => {
        addBotMessage(
          `Perfecto. Voy a confirmarte la cita:\n\nServicio: ${datos.servicio}\nDia: ${datos.fecha}\nFranja: ${datos.hora}\nNombre: ${datos.nombre}\nTelefono: ${valor}\n\nConfirmamos?`,
          ["Si, confirmar", "Modificar algo"]
        );
      }, 500);
    }
  };

  const handleConfirmar = (opcion: string) => {
    addUserMessage(opcion);
    if (opcion.includes("Si")) {
      setPaso("exito");
      setTimeout(() => {
        addBotMessage(
          `CITA CONFIRMADA!\n\nTu numero de confirmacion es: AUR-${Math.floor(Math.random() * 90000) + 10000}\n\nTe llegara un email a tu correo y un WhatsApp 24h antes recordandotelo.\n\nSi necesitas cambiar la cita, escribeme cuando quieras. Estoy aqui 24/7.`
        );
      }, 500);
    }
  };

  const ultimoMensaje = mensajes[mensajes.length - 1];

  return (
    <section id="reservar" className="py-24 bg-gradient-to-br from-sky-50 via-white to-cyan-50">
      <div className="max-w-4xl mx-auto px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <div className="inline-flex items-center gap-2 bg-emerald-100 text-emerald-700 px-4 py-2 rounded-full text-sm font-medium mb-4">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
            </span>
            Asistente activo - Responde en segundos
          </div>
          <h2 className="text-4xl lg:text-5xl font-bold mb-4">Reserva tu cita ahora</h2>
          <p className="text-xl text-slate-600">Disponible 24/7. Sin llamadas. Sin esperas.</p>
        </motion.div>

        <div className="bg-white rounded-3xl shadow-2xl shadow-sky-500/10 overflow-hidden border border-slate-100">
          <div className="bg-gradient-to-r from-sky-500 to-cyan-500 p-6 text-white">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center backdrop-blur-sm">
                <MessageCircle className="w-6 h-6" />
              </div>
              <div>
                <div className="font-bold text-lg">Aura - Aurora Dental</div>
                <div className="text-sm text-sky-100 flex items-center gap-2">
                  <span className="w-2 h-2 bg-emerald-400 rounded-full"></span>
                  En linea
                </div>
              </div>
            </div>
          </div>

          <div ref={chatRef} className="h-96 overflow-y-auto p-6 space-y-4 bg-slate-50">
            <AnimatePresence>
              {mensajes.map((m, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className={`flex ${m.tipo === "user" ? "justify-end" : "justify-start"}`}
                >
                  <div className={`max-w-[80%] rounded-2xl px-5 py-3 ${m.tipo === "user" ? "bg-sky-500 text-white" : "bg-white border border-slate-200 text-slate-900 shadow-sm"}`}>
                    <p className="whitespace-pre-line text-sm">{m.texto}</p>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>

            {escribiendo && (
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="flex justify-start">
                <div className="bg-white border border-slate-200 rounded-2xl px-5 py-3 flex gap-1">
                  <span className="w-2 h-2 bg-slate-400 rounded-full animate-bounce" style={{ animationDelay: "0ms" }}></span>
                  <span className="w-2 h-2 bg-slate-400 rounded-full animate-bounce" style={{ animationDelay: "150ms" }}></span>
                  <span className="w-2 h-2 bg-slate-400 rounded-full animate-bounce" style={{ animationDelay: "300ms" }}></span>
                </div>
              </motion.div>
            )}

            {!escribiendo && ultimoMensaje?.opciones && paso !== "exito" && (
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="flex flex-wrap gap-2 justify-start">
                {ultimoMensaje.opciones.map((op, i) => (
                  <button
                    key={i}
                    onClick={() => paso === "confirmar" ? handleConfirmar(op) : handleOpcion(op)}
                    className="bg-white border-2 border-sky-200 hover:border-sky-500 hover:bg-sky-50 text-slate-900 rounded-full px-4 py-2 text-sm font-medium transition-all"
                  >
                    {op}
                  </button>
                ))}
              </motion.div>
            )}

            {paso === "exito" && (
              <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} className="flex justify-center mt-6">
                <div className="bg-emerald-50 border border-emerald-200 rounded-2xl p-6 text-center max-w-md">
                  <CheckCircle2 className="w-12 h-12 text-emerald-500 mx-auto mb-3" />
                  <div className="font-bold text-emerald-900 mb-1">Listo!</div>
                  <div className="text-sm text-emerald-700">Nos vemos pronto en Aurora Dental</div>
                </div>
              </motion.div>
            )}
          </div>

          {(paso === "nombre" || paso === "telefono") && !escribiendo && (
            <form onSubmit={handleSubmit} className="p-4 border-t border-slate-200 bg-white">
              <div className="flex gap-2">
                <input
                  type={paso === "telefono" ? "tel" : "text"}
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  placeholder={paso === "telefono" ? "Tu numero de telefono..." : "Tu nombre completo..."}
                  className="flex-1 bg-slate-50 border border-slate-200 rounded-full px-5 py-3 focus:outline-none focus:border-sky-500"
                  autoFocus
                />
                <button type="submit" className="bg-sky-500 hover:bg-sky-600 text-white rounded-full p-3 transition-colors">
                  <Send className="w-5 h-5" />
                </button>
              </div>
            </form>
          )}
        </div>

        <div className="text-center mt-6 text-sm text-slate-500">
          Tus datos estan protegidos - Cumplimos RGPD
        </div>
      </div>
    </section>
  );
}

"use client";

import { motion } from "framer-motion";
import { Clock, PhoneOff, CalendarX } from "lucide-react";

const problemas = [
  {
    icon: PhoneOff,
    titulo: "Cansado de no poder llamar en horario?",
    descripcion: "Nuestro asistente virtual atiende 24/7. Llamanos a las 3 AM si quieres.",
    color: "from-rose-500 to-pink-500",
  },
  {
    icon: CalendarX,
    titulo: "Olvidaste tu ultima cita?",
    descripcion: "Te enviamos recordatorios automaticos por WhatsApp 24h antes.",
    color: "from-amber-500 to-orange-500",
  },
  {
    icon: Clock,
    titulo: "No tienes tiempo de esperar?",
    descripcion: "Reserva en 30 segundos sin llamadas ni esperas en linea.",
    color: "from-sky-500 to-cyan-500",
  },
];

export default function Problemas() {
  return (
    <section className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl lg:text-5xl font-bold mb-4">Lo entendemos.</h2>
          <p className="text-xl text-slate-600 max-w-2xl mx-auto">
            Sabemos que ir al dentista no es agradable. Por eso lo hicimos todo mas facil.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8">
          {problemas.map((p, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.15 }}
              className="group relative p-8 rounded-3xl bg-gradient-to-br from-slate-50 to-white border border-slate-100 hover:shadow-xl transition-all duration-300"
            >
              <div className={`inline-flex w-14 h-14 rounded-2xl bg-gradient-to-br ${p.color} items-center justify-center mb-6 group-hover:scale-110 transition-transform`}>
                <p.icon className="w-7 h-7 text-white" />
              </div>
              <h3 className="text-xl font-bold mb-3">{p.titulo}</h3>
              <p className="text-slate-600">{p.descripcion}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

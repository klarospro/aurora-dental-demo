"use client";

import { motion } from "framer-motion";

const equipo = [
  { nombre: "Dra. Carmen Vidal", cargo: "Directora medica", especialidad: "Ortodoncia y estetica", avatar: "CV", anos: "15 anos" },
  { nombre: "Dr. Javier Morales", cargo: "Implantologo", especialidad: "Implantes y rehabilitacion", avatar: "JM", anos: "12 anos" },
  { nombre: "Dra. Laura Sanchez", cargo: "Odontopediatra", especialidad: "Especialista en ninos", avatar: "LS", anos: "8 anos" },
  { nombre: "Dr. Andres Perez", cargo: "Endodoncista", especialidad: "Tratamientos de conductos", avatar: "AP", anos: "10 anos" },
];

export default function Equipo() {
  return (
    <section id="equipo" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl lg:text-5xl font-bold mb-4">El mejor equipo a tu cuidado</h2>
          <p className="text-xl text-slate-600">Profesionales certificados con anos de experiencia</p>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {equipo.map((m, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="group bg-gradient-to-br from-sky-50 to-cyan-50 rounded-3xl p-8 text-center hover:shadow-xl transition-all"
            >
              <div className="w-24 h-24 mx-auto mb-4 rounded-full bg-gradient-to-br from-sky-500 to-emerald-500 flex items-center justify-center text-white text-3xl font-bold shadow-lg group-hover:scale-110 transition-transform">
                {m.avatar}
              </div>
              <h3 className="text-xl font-bold mb-1">{m.nombre}</h3>
              <p className="text-sky-600 font-medium mb-2">{m.cargo}</p>
              <p className="text-sm text-slate-600 mb-3">{m.especialidad}</p>
              <div className="inline-block bg-white px-3 py-1 rounded-full text-xs font-medium text-slate-700">
                {m.anos} de experiencia
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

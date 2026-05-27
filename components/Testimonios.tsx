"use client";

import { motion } from "framer-motion";
import { Star } from "lucide-react";

const testimonios = [
  {
    nombre: "Maria Gonzalez",
    edad: 34,
    comentario: "Pude reservar mi cita a las 11 de la noche un domingo. Increible. Nunca habia vivido algo asi en una clinica dental.",
    rating: 5,
    tratamiento: "Limpieza dental",
  },
  {
    nombre: "Carlos Ramirez",
    edad: 45,
    comentario: "El bot me recordo la cita 24h antes y otra vez 2h antes. No me olvido nunca. Mi ortodoncia va perfecta.",
    rating: 5,
    tratamiento: "Ortodoncia Invisalign",
  },
  {
    nombre: "Patricia Nunez",
    edad: 52,
    comentario: "Vine por urgencia un sabado a las 22h. El bot me dio cita inmediata para el lunes a primera hora. Profesionalidad total.",
    rating: 5,
    tratamiento: "Implante dental",
  },
];

export default function Testimonios() {
  return (
    <section id="testimonios" className="py-24 bg-gradient-to-br from-slate-900 to-sky-900 text-white">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl lg:text-5xl font-bold mb-4">Pacientes que ya confian en nosotros</h2>
          <p className="text-xl text-slate-300">Lo que dicen quienes ya viven la experiencia Aurora</p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-6">
          {testimonios.map((t, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.15 }}
              className="bg-white/10 backdrop-blur-md rounded-3xl p-8 border border-white/20"
            >
              <div className="flex gap-1 mb-4">
                {[...Array(t.rating)].map((_, idx) => (
                  <Star key={idx} className="w-5 h-5 fill-yellow-400 text-yellow-400" />
                ))}
              </div>
              <p className="mb-6 leading-relaxed">{t.comentario}</p>
              <div className="border-t border-white/20 pt-4">
                <div className="font-semibold">{t.nombre}, {t.edad} anos</div>
                <div className="text-sm text-sky-300">{t.tratamiento}</div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

"use client";

import { motion } from "framer-motion";
import { Sparkles, Smile, Wrench, Heart, Baby, Shield } from "lucide-react";

const servicios = [
  { icon: Sparkles, titulo: "Limpieza dental", desc: "Profilaxis profunda con ultrasonido", precio: "Desde 45 EUR" },
  { icon: Smile, titulo: "Blanqueamiento", desc: "Resultados visibles en 1 sola sesion", precio: "Desde 199 EUR" },
  { icon: Wrench, titulo: "Ortodoncia invisible", desc: "Alineadores transparentes Invisalign", precio: "Desde 2.400 EUR" },
  { icon: Heart, titulo: "Implantes", desc: "Tecnologia de ultima generacion", precio: "Desde 850 EUR" },
  { icon: Baby, titulo: "Odontopediatria", desc: "Especialistas en ninos", precio: "Desde 35 EUR" },
  { icon: Shield, titulo: "Endodoncia", desc: "Tratamiento de conductos sin dolor", precio: "Desde 180 EUR" },
];

export default function Servicios() {
  return (
    <section id="servicios" className="py-24 bg-gradient-to-br from-sky-50 to-cyan-50">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl lg:text-5xl font-bold mb-4">Nuestros servicios</h2>
          <p className="text-xl text-slate-600">Todo lo que necesitas para una sonrisa perfecta</p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {servicios.map((s, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              whileHover={{ y: -5 }}
              className="bg-white rounded-3xl p-8 shadow-lg shadow-sky-500/5 hover:shadow-xl hover:shadow-sky-500/10 transition-all"
            >
              <div className="inline-flex w-14 h-14 rounded-2xl bg-sky-100 items-center justify-center mb-6">
                <s.icon className="w-7 h-7 text-sky-600" />
              </div>
              <h3 className="text-xl font-bold mb-2">{s.titulo}</h3>
              <p className="text-slate-600 mb-4">{s.desc}</p>
              <div className="text-2xl font-bold text-sky-600">{s.precio}</div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

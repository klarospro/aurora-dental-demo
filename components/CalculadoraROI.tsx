"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { TrendingUp, AlertTriangle } from "lucide-react";

export default function CalculadoraROI() {
  const [citasMes, setCitasMes] = useState(20);
  const [precioCita, setPrecioCita] = useState(80);

  const perdidaMensual = citasMes * precioCita;
  const perdidaAnual = perdidaMensual * 12;
  const ahorroConBot = Math.round(perdidaMensual * 0.7);

  return (
    <section className="py-24 bg-gradient-to-br from-amber-50 to-orange-50">
      <div className="max-w-6xl mx-auto px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <div className="inline-flex items-center gap-2 bg-amber-100 text-amber-800 px-4 py-2 rounded-full text-sm font-medium mb-4">
            <AlertTriangle className="w-4 h-4" />
            Cuanto pierdes en citas fantasma?
          </div>
          <h2 className="text-4xl lg:text-5xl font-bold mb-4">Calcula tu perdida real</h2>
          <p className="text-xl text-slate-600">Descubre cuanto dinero estas perdiendo y como recuperarlo</p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-8">
          <div className="bg-white rounded-3xl p-8 shadow-xl">
            <h3 className="text-2xl font-bold mb-6">Datos de tu clinica</h3>

            <div className="space-y-6">
              <div>
                <label className="block text-sm font-medium mb-3">
                  Cuantas citas pierdes al mes (no-shows)?
                </label>
                <input
                  type="range"
                  min="1"
                  max="100"
                  value={citasMes}
                  onChange={(e) => setCitasMes(Number(e.target.value))}
                  className="w-full"
                />
                <div className="text-3xl font-bold text-sky-600 mt-2">
                  {citasMes} citas perdidas
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium mb-3">
                  Precio medio por cita (EUR)
                </label>
                <input
                  type="range"
                  min="30"
                  max="300"
                  value={precioCita}
                  onChange={(e) => setPrecioCita(Number(e.target.value))}
                  className="w-full"
                />
                <div className="text-3xl font-bold text-sky-600 mt-2">
                  {precioCita} EUR
                </div>
              </div>
            </div>
          </div>

          <div className="bg-gradient-to-br from-rose-500 to-orange-500 rounded-3xl p-8 text-white shadow-xl">
            <h3 className="text-2xl font-bold mb-6">Tu perdida real</h3>

            <div className="space-y-4">
              <div>
                <div className="text-sm opacity-80">Cada mes pierdes:</div>
                <div className="text-5xl font-bold">{perdidaMensual.toLocaleString()} EUR</div>
              </div>

              <div className="h-px bg-white/30"></div>

              <div>
                <div className="text-sm opacity-80">Al ano pierdes:</div>
                <div className="text-5xl font-bold">{perdidaAnual.toLocaleString()} EUR</div>
              </div>

              <div className="bg-white/20 rounded-2xl p-6 mt-6 backdrop-blur-sm">
                <div className="flex items-center gap-2 mb-2">
                  <TrendingUp className="w-5 h-5" />
                  <span className="font-medium">Con nuestro sistema:</span>
                </div>
                <div className="text-3xl font-bold">+{ahorroConBot.toLocaleString()} EUR / mes</div>
                <div className="text-sm opacity-90 mt-1">
                  Reduccion del 70% de no-shows con recordatorios automaticos
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

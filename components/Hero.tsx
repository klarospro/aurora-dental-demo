"use client";

import { motion } from "framer-motion";
import { Calendar, Clock, Shield, Star, ArrowRight } from "lucide-react";

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center overflow-hidden bg-gradient-to-br from-sky-50 via-white to-cyan-50 pt-20">
      
      {/* Bolas de fondo animadas */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <motion.div
          animate={{ x: [0, 30, 0], y: [0, -30, 0] }}
          transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
          className="absolute top-20 left-10 w-96 h-96 bg-sky-200 rounded-full mix-blend-multiply filter blur-3xl opacity-50"
        />
        <motion.div
          animate={{ x: [0, -30, 0], y: [0, 30, 0] }}
          transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
          className="absolute top-40 right-10 w-[500px] h-[500px] bg-cyan-200 rounded-full mix-blend-multiply filter blur-3xl opacity-50"
        />
        <motion.div
          animate={{ x: [0, 20, 0], y: [0, -20, 0] }}
          transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
          className="absolute bottom-20 left-1/3 w-[400px] h-[400px] bg-emerald-200 rounded-full mix-blend-multiply filter blur-3xl opacity-40"
        />
      </div>

      <div className="relative max-w-7xl mx-auto px-6 lg:px-8 py-20 grid lg:grid-cols-2 gap-16 items-center">
        
        {/* Columna izquierda: Texto */}
        <div>
          
          {/* Tag superior */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center gap-2 bg-white/80 backdrop-blur-sm border border-sky-100 text-sky-700 px-4 py-2 rounded-full text-sm font-medium mb-8 shadow-sm"
          >
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
            </span>
            Asistente virtual disponible 24/7
          </motion.div>

          {/* Título */}
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="text-5xl sm:text-6xl lg:text-7xl font-display font-bold leading-[1.1] mb-6 text-slate-900"
          >
            Tu sonrisa,
            <br />
            <span className="gradient-text italic">nuestra pasión.</span>
          </motion.h1>

          {/* Subtítulo */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-xl text-slate-600 mb-10 leading-relaxed max-w-xl"
          >
            La primera clínica dental que te atiende a las 3 AM si lo necesitas. 
            Reserva tu cita en <strong className="text-slate-900">menos de 30 segundos</strong> sin 
            llamadas ni esperas.
          </motion.p>

          {/* CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="flex flex-col sm:flex-row gap-4 mb-12"
          >
            <motion.a
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              href="#reservar"
              className="group inline-flex items-center justify-center gap-2 bg-slate-900 hover:bg-slate-800 text-white font-semibold px-8 py-4 rounded-full shadow-xl shadow-slate-900/20 transition-colors"
            >
              <Calendar className="w-5 h-5" />
              Reservar cita ahora
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </motion.a>

            <motion.a
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              href="#servicios"
              className="inline-flex items-center justify-center gap-2 bg-white hover:bg-slate-50 text-slate-900 font-semibold px-8 py-4 rounded-full border-2 border-slate-200 transition-colors"
            >
              Ver servicios
            </motion.a>
          </motion.div>

          {/* Stats */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="grid grid-cols-3 gap-6 max-w-md"
          >
            <div>
              <div className="text-3xl lg:text-4xl font-display font-bold text-slate-900">
                +2.500
              </div>
              <div className="text-sm text-slate-600 mt-1">
                Pacientes felices
              </div>
            </div>
            <div>
              <div className="text-3xl lg:text-4xl font-display font-bold text-slate-900">
                15
              </div>
              <div className="text-sm text-slate-600 mt-1">
                Años de experiencia
              </div>
            </div>
            <div>
              <div className="flex items-center gap-1">
                <span className="text-3xl lg:text-4xl font-display font-bold text-slate-900">
                  4.9
                </span>
                <Star className="w-5 h-5 fill-yellow-400 text-yellow-400" />
              </div>
              <div className="text-sm text-slate-600 mt-1">
                Valoración Google
              </div>
            </div>
          </motion.div>
        </div>

        {/* Columna derecha: Visual */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, delay: 0.3 }}
          className="relative"
        >
          
          {/* Card principal */}
          <div className="relative aspect-square max-w-lg mx-auto">
            <div className="absolute inset-0 bg-gradient-to-br from-sky-400 via-cyan-400 to-emerald-400 rounded-[3rem] rotate-3 shadow-2xl shadow-sky-500/30" />
            
            <motion.div
              animate={{ rotate: [-2, 2, -2] }}
              transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
              className="relative bg-white rounded-[3rem] p-12 flex flex-col items-center justify-center h-full shadow-xl"
            >
              <div className="text-[120px] leading-none mb-6">🦷</div>
              <h3 className="font-display text-3xl font-bold mb-3 text-center">
                Aurora <span className="gradient-text">Dental</span>
              </h3>
              <p className="text-slate-600 text-center text-sm leading-relaxed">
                Tecnología premium al servicio<br />de tu sonrisa perfecta
              </p>
            </motion.div>
          </div>

          {/* Card flotante 1 — Cita confirmada */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.8 }}
            className="absolute -bottom-4 -left-4 lg:-left-12 bg-white rounded-2xl shadow-xl p-5 max-w-xs border border-slate-100"
          >
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 bg-emerald-100 rounded-full flex items-center justify-center flex-shrink-0">
                <Shield className="w-6 h-6 text-emerald-600" />
              </div>
              <div>
                <div className="font-semibold text-sm">Cita confirmada</div>
                <div className="text-xs text-slate-500">Hace 2 minutos</div>
              </div>
            </div>
          </motion.div>

          {/* Card flotante 2 — Tiempo respuesta */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 1 }}
            className="absolute -top-4 -right-4 lg:-right-8 bg-white rounded-2xl shadow-xl p-5 border border-slate-100"
          >
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 bg-sky-100 rounded-full flex items-center justify-center">
                <Clock className="w-6 h-6 text-sky-600" />
              </div>
              <div>
                <div className="font-semibold text-sm">Respuesta en</div>
                <div className="text-lg font-bold text-sky-600">&lt; 30 seg</div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      </div>

    </section>
  );
}
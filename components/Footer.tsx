import { MapPin, Phone, Mail, Clock } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-slate-900 text-white py-16">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="grid md:grid-cols-4 gap-8">
          <div>
            <h3 className="text-2xl font-bold mb-4">Aurora Dental</h3>
            <p className="text-slate-400">Tu sonrisa, nuestra pasion. Atencion 24/7.</p>
          </div>

          <div>
            <h4 className="font-bold mb-4">Servicios</h4>
            <ul className="space-y-2 text-slate-400">
              <li>Limpieza dental</li>
              <li>Ortodoncia</li>
              <li>Implantes</li>
              <li>Estetica dental</li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold mb-4">Contacto</h4>
            <ul className="space-y-3 text-slate-400">
              <li className="flex items-center gap-2">
                <MapPin className="w-4 h-4" />
                Calle Mayor 123, Madrid
              </li>
              <li className="flex items-center gap-2">
                <Phone className="w-4 h-4" />
                +34 900 123 456
              </li>
              <li className="flex items-center gap-2">
                <Mail className="w-4 h-4" />
                hola@auroradental.es
              </li>
              <li className="flex items-center gap-2">
                <Clock className="w-4 h-4" />
                Bot 24/7 - Clinica L-V 9-20h
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold mb-4">Powered by</h4>
            <a href="https://macdestudios.com" className="inline-block">
              <div className="bg-gradient-to-br from-yellow-400 to-yellow-600 text-black font-bold px-4 py-2 rounded-lg">
                MACD STUDIOS
              </div>
            </a>
            <p className="text-sm text-slate-500 mt-2">Automatizacion con IA para tu negocio</p>
          </div>
        </div>

        <div className="border-t border-slate-800 mt-12 pt-8 text-center text-slate-500 text-sm">
          (c) 2026 Aurora Dental (DEMO MACD STUDIOS) - Sitio creado como demostracion
        </div>
      </div>
    </footer>
  );
}

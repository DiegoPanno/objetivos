// src/components/ClarityWebModule.jsx
import React, { useState } from 'react';

export default function ClarityWebModule({ datosClarity }) {
  const [mostrarGuia, setMostrarGuia] = useState(false);

  if (!datosClarity || !datosClarity.ultimoRegistro) {
    return null;
  }

  const { ultimoRegistro, historial = [] } = datosClarity;
  const {
    fecha,
    sesiones,
    rageClicks,
    deadClicks,
    erroresJs,
    quickBacks,
    scrollPromedio,
  } = ultimoRegistro;

  // Evaluación rápida de salud UX
  const hayAlertaCritica = rageClicks > 2 || erroresJs > 92;
  const hayAtencion = rageClicks > 1 || deadClicks > 10 || quickBacks > 30;

  const estadoGeneral = hayAlertaCritica
    ? {
        texto: '🔴 Revisar Fricción',
        clases: 'bg-rose-500/15 text-rose-300 border-rose-500/30',
      }
    : hayAtencion
    ? {
        texto: '🟡 Monitorear',
        clases: 'bg-amber-500/15 text-amber-300 border-amber-500/30',
      }
    : {
        texto: '🟢 Tienda Fluida',
        clases: 'bg-emerald-500/15 text-emerald-300 border-emerald-500/30',
      };

  const tarjetasMetricas = [
    {
      tituloEn: 'Rage Clicks',
      subtituloEs: 'Clics de frustración (botones trabados)',
      valor: `${rageClicks.toLocaleString('es-AR', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}%`,
      colorValor: rageClicks > 1.5 ? 'text-rose-400' : 'text-emerald-300',
      referencia: rageClicks <= 1 ? 'Óptimo (< 1%)' : 'Revisar botones/filtros',
    },
    {
      tituloEn: 'Dead Clicks',
      subtituloEs: 'Clics muertos (elementos sin enlace)',
      valor: `${deadClicks.toLocaleString('es-AR', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}%`,
      colorValor: deadClicks > 12 ? 'text-amber-300' : 'text-cyan-300',
      referencia: deadClicks <= 12 ? 'Normal en tienda' : 'Revisar banners/fotos',
    },
    {
      tituloEn: 'JavaScript Errors',
      subtituloEs: 'Sesiones con fallos técnicos de código',
      valor: `${erroresJs.toLocaleString('es-AR', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}%`,
      colorValor: erroresJs > 85 ? 'text-rose-400' : 'text-amber-300',
      referencia: 'Vigilar picos repentinos',
    },
    {
      tituloEn: 'Quick Backs',
      subtituloEs: 'Retrocesos rápidos (vuelven atrás enseguida)',
      valor: `${quickBacks.toLocaleString('es-AR', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}%`,
      colorValor: quickBacks > 30 ? 'text-rose-400' : 'text-indigo-300',
      referencia: quickBacks <= 25 ? 'Buena relevancia' : 'Revisar tráfico de Ads',
    },
    {
      tituloEn: 'Scroll Depth',
      subtituloEs: 'Profundidad promedio de lectura en página',
      valor: `${scrollPromedio.toLocaleString('es-AR', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}%`,
      colorValor: 'text-purple-300',
      referencia: scrollPromedio >= 45 ? 'Ven precio y cuotas' : 'Contenido muy abajo',
    },
  ];

  return (
    <section className="bg-slate-900 border border-slate-800 p-5 sm:p-6 rounded-3xl shadow-xl space-y-5">
      {/* HEADER */}
      <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-3 border-b border-slate-800 pb-4">
        <div>
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-xl">🩺</span>
            <h2 className="text-base sm:text-lg font-black tracking-wider text-slate-100 uppercase">
              Salud UX & Experiencia de Compra (Microsoft Clarity)
            </h2>
            <span className={`text-[11px] font-black px-2.5 py-0.5 rounded-full border ${estadoGeneral.clases}`}>
              {estadoGeneral.texto}
            </span>
          </div>
          <p className="text-xs text-slate-400 mt-0.5">
            Diagnóstico diario de fricción en web • Último corte: <strong className="text-slate-200">{fecha}</strong> ({sesiones.toLocaleString('es-AR')} sesiones analizadas)
          </p>
        </div>

        <button
          onClick={() => setMostrarGuia(!mostrarGuia)}
          className="px-3 py-1.5 rounded-xl text-xs font-bold bg-slate-950 hover:bg-slate-800 text-slate-300 border border-slate-800 transition cursor-pointer"
        >
          {mostrarGuia ? '✕ Cerrar glosario' : 'ℹ️ ¿Cómo leer estos datos?'}
        </button>
      </div>

      {/* GLOSARIO DESPLEGABLE */}
      {mostrarGuia && (
        <div className="bg-slate-950/80 border border-indigo-500/30 rounded-2xl p-4 text-xs text-slate-300 space-y-2">
          <p className="font-black text-indigo-300 uppercase tracking-wider">
            Guía rápida para detectar problemas antes que caigan las ventas:
          </p>
          <ul className="grid grid-cols-1 md:grid-cols-2 gap-2 text-[11px] leading-relaxed">
            <li><strong className="text-white">• Rage Clicks:</strong> Si sube de golpe, algún botón ("Comprar", filtro de litros o cupón) dejó de responder.</li>
            <li><strong className="text-white">• Dead Clicks:</strong> Gente haciendo clic en banners o imágenes creyendo que son enlaces.</li>
            <li><strong className="text-white">• JS Errors:</strong> Errores de scripts en el navegador. Observar salto respecto a ayer, revisar el checkout.</li>
            <li><strong className="text-white">• Quick Backs:</strong> Usuarios que entran y salen rápido; útil para controlar si una campaña de Ads trae tráfico frío.</li>
          </ul>
        </div>
      )}

      {/* TARJETAS DE MÉTRICAS CON TÍTULO EN INGLÉS + TRADUCCIÓN EN ESPAÑOL */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
        {tarjetasMetricas.map((m, idx) => (
          <div
            key={idx}
            className="bg-slate-950/75 p-4 rounded-2xl border border-slate-850 flex flex-col justify-between hover:border-slate-700 transition"
          >
            <div>
              <span className="text-xs uppercase font-black text-slate-100 tracking-wider block">
                {m.tituloEn}
              </span>
              <span className="text-[11px] text-slate-400 font-medium leading-snug block mt-0.5">
                {m.subtituloEs}
              </span>
            </div>

            <div className="mt-3 pt-2.5 border-t border-slate-800/70">
              <span className={`text-2xl font-black block ${m.colorValor}`}>
                {m.valor}
              </span>
              <span className="text-[10px] font-bold text-slate-500 block mt-0.5">
                {m.referencia}
              </span>
            </div>
          </div>
        ))}
      </div>

      {/* HISTORIAL ÚLTIMOS DÍAS (CUANDO HAYA MÁS DE 1 FILA) */}
      {historial.length > 1 && (
        <div className="bg-slate-950/50 rounded-2xl border border-slate-850 p-3.5">
          <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider block mb-2">
            📅 Últimos registros diarios
          </span>
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead>
                <tr className="text-slate-500 border-b border-slate-800">
                  <th className="py-1.5 pr-3">Fecha</th>
                  <th className="py-1.5 px-3">Sesiones</th>
                  <th className="py-1.5 px-3">Rage Clicks</th>
                  <th className="py-1.5 px-3">Dead Clicks</th>
                  <th className="py-1.5 px-3">Errores JS</th>
                  <th className="py-1.5 px-3">Quick Backs</th>
                  <th className="py-1.5 pl-3">Scroll</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800/60">
                {historial.slice(-5).reverse().map((fila, i) => (
                  <tr key={i} className="text-slate-300">
                    <td className="py-1.5 pr-3 font-mono font-bold text-slate-200">{fila.fecha}</td>
                    <td className="py-1.5 px-3">{fila.sesiones.toLocaleString('es-AR')}</td>
                    <td className="py-1.5 px-3 text-emerald-400 font-bold">{fila.rageClicks.toFixed(2)}%</td>
                    <td className="py-1.5 px-3">{fila.deadClicks.toFixed(2)}%</td>
                    <td className="py-1.5 px-3 text-amber-300">{fila.erroresJs.toFixed(2)}%</td>
                    <td className="py-1.5 px-3">{fila.quickBacks.toFixed(2)}%</td>
                    <td className="py-1.5 pl-3">{fila.scrollPromedio.toFixed(2)}%</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </section>
  );
}
import React, { useState, useEffect } from "react";
import { Cpu, RotateCcw, Brain, Terminal, Zap, ShieldCheck } from "lucide-react";

export default function ControlSim() {
  const [controlMode, setControlMode] = useState<"hardware" | "code" | "ai">("hardware");
  
  // Code runner variables
  const [simDistance, setSimDistance] = useState(25); // value inside the code
  
  // AI variables
  const [epoch, setEpoch] = useState(0);
  const [reward, setReward] = useState(-50);
  const [successRate, setSuccessRate] = useState(1);
  const [learningState, setLearningState] = useState<"idle" | "training" | "completed">("idle");
  const [steps, setSteps] = useState<string>(
    "Presiona 'Entrenar Modelo' para iniciar el entrenamiento por refuerzo del robot bípedo..."
  );

  // Periodic ticker for AI Training simulation
  useEffect(() => {
    let interval: number;
    if (learningState === "training") {
      interval = setInterval(() => {
        setEpoch((prev) => {
          if (prev >= 100) {
            setLearningState("completed");
            setSteps("¡Entrenamiento Completo! El robot aprendió a caminar de forma 100% estable. Recompensa optimizada.");
            return 100;
          }
          const nextEpoch = prev + 5;
          // Reward increases with some noise
          setReward((curr) => Math.round(curr + (Math.random() * 18 - 4)));
          setSuccessRate((curr) => {
            const nextRate = curr + Math.round(Math.random() * 10);
            return nextRate > 99 ? 99 : nextRate;
          });

          // State details
          if (nextEpoch < 30) {
            setSteps(`Época ${nextEpoch}: El robot bípedo intenta dar un paso. Cae al suelo de espaldas. Reajustando centro de masas.`);
          } else if (nextEpoch < 60) {
            setSteps(`Época ${nextEpoch}: Da 3 pasos seguidos. Pierde el equilibrio lateral. Servo tobillo izquierdo absorbe fuerza.`);
          } else if (nextEpoch < 90) {
            setSteps(`Época ${nextEpoch}: Camina 12 metros estables. El acelerómetro compensa ráfagas de viento menores.`);
          } else {
            setSuccessRate(100);
            setReward(280);
            setSteps(`Época ${nextEpoch}: ¡Nivel óptimo alcanzado! Camina infinitamente a velocidad constante sin oscilaciones.`);
          }

          return nextEpoch;
        });
      }, 350) as unknown as number;
    }
    return () => clearInterval(interval);
  }, [learningState]);

  const handleResetAI = () => {
    setEpoch(0);
    setReward(-50);
    setSuccessRate(1);
    setLearningState("idle");
    setSteps("Presiona 'Entrenar Modelo' para iniciar el entrenamiento por refuerzo del robot bípedo...");
  };

  const getLogColor = () => {
    if (learningState === "idle") return "text-slate-400";
    if (learningState === "completed") return "text-emerald-400 font-bold";
    return "text-amber-400";
  };

  return (
    <div className="bg-slate-900 border border-slate-700/80 rounded-xl p-5 shadow-xl text-slate-100 flex flex-col h-full justify-between">
      <div>
        <div className="flex items-center justify-between border-b border-slate-800 pb-3 mb-4">
          <span className="text-xs uppercase tracking-widest text-violet-400 font-mono font-bold">● EL CEREBRO DE LA MÁQUINA</span>
          <span className="bg-violet-950 text-violet-300 text-[10px] px-2 py-0.5 rounded border border-violet-800 font-mono">
            Sistemas de Control
          </span>
        </div>

        {/* Option selectors */}
        <div className="grid grid-cols-3 gap-1 bg-slate-950 p-1 rounded-lg mb-4">
          <button
            onClick={() => setControlMode("hardware")}
            className={`py-1.5 rounded text-xs font-mono transition-all ${
              controlMode === "hardware"
                ? "bg-violet-600 text-white font-bold"
                : "bg-transparent text-slate-400 hover:text-slate-200"
            }`}
          >
            Hardware
          </button>
          <button
            onClick={() => setControlMode("code")}
            className={`py-1.5 rounded text-xs font-mono transition-all ${
              controlMode === "code"
                ? "bg-violet-600 text-white font-bold"
                : "bg-transparent text-slate-400 hover:text-slate-200"
            }`}
          >
            Código de Control
          </button>
          <button
            onClick={() => setControlMode("ai")}
            className={`py-1.5 rounded text-xs font-mono transition-all ${
              controlMode === "ai"
                ? "bg-violet-600 text-white font-bold"
                : "bg-transparent text-slate-400 hover:text-slate-200"
            }`}
          >
            IA & Aprendizaje
          </button>
        </div>

        {/* Hardware Mode Screen */}
        {controlMode === "hardware" && (
          <div className="space-y-4 animate-fadeIn">
            <div className="grid grid-cols-2 gap-3">
              {/* Arduino card */}
              <div className="bg-slate-950 border border-slate-800 p-3.5 rounded-lg flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-[9px] px-1.5 py-0.5 bg-blue-950 text-blue-300 border border-blue-800 font-mono rounded">
                      MICROCONTROLADOR
                    </span>
                    <span className="text-emerald-400 text-[9px] font-mono font-bold">16 Mhz</span>
                  </div>
                  <h4 className="text-xs font-bold text-slate-200 uppercase tracking-wide">Placa Arduino</h4>
                  <p className="text-[10px] text-slate-400 mt-1 leading-relaxed">
                    Un chip compacto diseñado para correr <strong>un único programa infinito</strong>. Reacciona a impulsos eléctricos en milisegundos directamente mapeados de hardware a pines, ideal para motores y servos.
                  </p>
                </div>
                
                <div className="mt-3 bg-slate-900 p-2 rounded text-[9px] font-mono space-y-1 text-slate-300 border border-slate-850">
                  <div>RAM: <span className="text-amber-400 font-bold">2 KiloBytes</span></div>
                  <div>S.O: <span className="text-red-400 font-bold">No Posee (Firmware directo)</span></div>
                  <div>Reactividad: <span className="text-emerald-400 font-bold">Ultra Alta (Instantánea)</span></div>
                </div>
              </div>

              {/* Raspberry Pi card */}
              <div className="bg-slate-950 border border-slate-800 p-3.5 rounded-lg flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-[9px] px-1.5 py-0.5 bg-purple-950 text-purple-300 border border-purple-800 font-mono rounded">
                      MICROPROCESADOR
                    </span>
                    <span className="text-emerald-400 text-[9px] font-mono font-bold">1.5 Ghz</span>
                  </div>
                  <h4 className="text-xs font-bold text-slate-200 uppercase tracking-wide">Raspberry Pi (PC)</h4>
                  <p className="text-[10px] text-slate-400 mt-1 leading-relaxed">
                    Una <strong>mini-computadora completa</strong> con sistema operativo Linux. Capaz de realizar multitarea real, procesamiento de video óptico de cámaras en tiempo real y bases de datos integradas.
                  </p>
                </div>
                
                <div className="mt-3 bg-slate-900 p-2 rounded text-[9px] font-mono space-y-1 text-slate-300 border border-slate-850">
                  <div>RAM: <span className="text-amber-400 font-bold">4 GigaBytes (4 Millones de veces más)</span></div>
                  <div>S.O: <span className="text-emerald-400 font-bold">Debian Linux / ROS</span></div>
                  <div>Reactividad: <span className="text-cyan-400 font-bold">Media / Programada (Multihilo)</span></div>
                </div>
              </div>
            </div>

            <div className="bg-slate-950/40 p-3.5 rounded-lg border border-slate-800">
              <span className="text-xs text-slate-300 font-bold block mb-1">Criterio de Ingeniería para Elección:</span>
              <p className="text-[10px] text-slate-400 leading-normal">
                Para el 90% de los robots, se usan <strong>ambos</strong> cerebros: la Raspberry Pi ejecuta el algoritmo de Inteligencia de Ruta o Visión de Cámara y le transmite comandos UART al Arduino, que se encarga de cambiar el PWM de las ruedas sin demoras del sistema operativo.
              </p>
            </div>
          </div>
        )}

        {/* Code Evaluator Screen */}
        {controlMode === "code" && (
          <div className="space-y-4 animate-fadeIn">
            <div className="bg-slate-950 border border-slate-800 rounded-lg p-3 min-h-[160px] flex flex-col justify-between text-slate-300">
              <div className="flex items-center justify-between border-b border-slate-900 pb-1.5 mb-2">
                <span className="text-[9px] font-mono text-slate-500">CONSOLA ARDUINO IDE (PARTE DEL BUCLE DE CONTROL)</span>
                <span className="text-[9.5px] font-mono text-indigo-400 font-bold">main.cpp</span>
              </div>

              {/* Responsive Code Snippet */}
              <div className="bg-slate-900/80 p-2.5 rounded font-mono text-[9px] space-y-1 text-slate-300 border border-slate-950 overflow-x-auto leading-relaxed">
                <div><span className="text-cyan-400 font-bold">void</span> <span className="text-yellow-400">loop</span>() &#123;</div>
                <div className="pl-4 text-slate-500">// 1. Percepción (Leer sensor)</div>
                <div className="pl-4"><span className="text-cyan-400">float</span> dist = <span className="text-yellow-400 font-bold">readUltrasonicDistance</span>();</div>
                <div className="pl-4 text-slate-500">// 2. Procesamiento (Evaluar condicional)</div>
                <div className="pl-4">
                  <span className="text-purple-400 font-bold">if</span> (dist &lt; <span className="text-amber-400 font-bold">20.0</span>) &#123;
                </div>
                <div className="pl-8 text-slate-500">// 3. Acción (Freno de emergencia)</div>
                <div className={`pl-8 ${simDistance < 20 ? "bg-red-950/60 text-red-300 border-l-2 border-red-500 pl-7" : ""}`}>
                  <span className="text-yellow-400">frenarMotores</span>();
                </div>
                <div className="pl-4">&#125; <span className="text-purple-400 font-bold">else</span> &#123;</div>
                <div className={`pl-8 ${simDistance >= 20 ? "bg-emerald-950/60 text-emerald-300 border-l-2 border-emerald-500 pl-7" : ""}`}>
                  <span className="text-yellow-400">avanzarMotores</span>(<span className="text-amber-400">150</span>); <span className="text-slate-500">// RPM</span>
                </div>
                <div className="pl-4">&#125;</div>
                <div>&#125;</div>
              </div>

              {/* Evaluated Decision Result */}
              <div className="mt-2.5 bg-slate-900 p-2 rounded text-[10px] font-mono flex items-center justify-between border border-slate-850">
                <span>Distancia simulada actual: <strong className="text-indigo-400">{simDistance} cm</strong></span>
                <span className={`px-2 py-0.5 rounded text-[9px] font-bold ${
                  simDistance < 20 ? "bg-red-950 text-red-400 border border-red-800" : "bg-emerald-950 text-emerald-400 border border-emerald-850"
                }`}>
                  {simDistance < 20 ? "⛔ LLAMADA A FRENARMOTORES()" : "🚗 EJECUTANDO AVANZARMOTORES()"}
                </span>
              </div>
            </div>

            {/* Code inputs changer */}
            <div className="bg-slate-950/40 p-3.5 rounded-lg border border-slate-800 space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-xs text-slate-300 font-bold">
                  Modificar Entrada de Distancia en la lectura
                </span>
                <span className="text-violet-400 font-mono text-xs font-bold">{simDistance} cm</span>
              </div>
              <input
                type="range"
                min="5"
                max="80"
                value={simDistance}
                onChange={(e) => setSimDistance(Number(e.target.value))}
                className="w-full accent-violet-500 h-1.5 bg-slate-800 rounded-lg cursor-pointer"
              />
              <div className="flex justify-between text-[10px] text-slate-400">
                <span>Zona de Colisión (&lt;20cm)</span>
                <span>Zona Libre (&gt;20cm)</span>
              </div>
              <p className="text-[10px] text-slate-400 leading-normal">
                Garantiza que el bucle condicional funcione alterando la distancia del sensor arriba y observando en tiempo real qué ramificación del código se ilumina y ejecuta en el cerebro virtual.
              </p>
            </div>
          </div>
        )}

        {/* AI Machine Learning screen */}
        {controlMode === "ai" && (
          <div className="space-y-4 animate-fadeIn">
            <div className="bg-slate-950 border border-slate-800 rounded-lg p-3.5 min-h-[160px] flex flex-col justify-between">
              <div className="flex items-center justify-between mb-1.5 border-b border-slate-900 pb-1.5">
                <span className="text-[9px] font-mono text-slate-500">APRENDIZAJE POR REFUERZO (RL MODEL TRAINING)</span>
                <span className="bg-violet-950 text-violet-300 text-[8px] px-1.5 rounded font-mono">ESTABILIZACIÓN BÍPEDA</span>
              </div>

              {/* Progress and Training logs */}
              <div className="grid grid-cols-3 gap-2.5 my-1.5 text-center font-mono">
                <div className="bg-slate-900 p-2 rounded border border-slate-850">
                  <div className="text-[8px] text-slate-500 uppercase">Época</div>
                  <div className="text-xs font-bold text-violet-400">{epoch}/100</div>
                </div>
                <div className="bg-slate-900 p-2 rounded border border-slate-850">
                  <div className="text-[8px] text-slate-500 uppercase">Recompensa</div>
                  <div className="text-xs font-bold text-amber-400">{reward} pts</div>
                </div>
                <div className="bg-slate-900 p-2 rounded border border-slate-850">
                  <div className="text-[8px] text-slate-500 uppercase">Tasa Éxito</div>
                  <div className="text-xs font-bold text-emerald-400">{successRate}%</div>
                </div>
              </div>

              {/* Animated Training monitor output */}
              <div className="bg-black/90 p-2.5 rounded h-16 border border-slate-900 overflow-y-auto">
                <p className={`font-mono text-[9px] leading-relaxed ${getLogColor()}`}>
                  {steps}
                </p>
              </div>
            </div>

            {/* AI Controls */}
            <div className="bg-slate-950/40 p-3.5 rounded-lg border border-slate-800 space-y-3">
              <div className="flex gap-2">
                <button
                  disabled={learningState === "training"}
                  onClick={() => setLearningState("training")}
                  className="flex-1 py-1.5 bg-violet-600 hover:bg-violet-500 disabled:bg-violet-950 disabled:text-slate-500 text-white font-bold text-xs rounded transition-all flex items-center justify-center gap-1.5"
                >
                  <Brain className="w-4 h-4" />
                  {learningState === "training" ? "Entrenando..." : "Entrenar Modelo"}
                </button>
                <button
                  onClick={handleResetAI}
                  className="px-3.5 py-1.5 bg-slate-900 border border-slate-800 hover:bg-slate-800 rounded text-xs text-slate-300 flex items-center justify-center"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                </button>
              </div>
              <p className="text-[10px] text-slate-400 leading-normal">
                El robot aprende por <strong>ensayo y error</strong>. En lugar de escribir reglas fijas, el algoritmo penaliza las caídas y premia el avance erguido, generando una red neuronal de estabilidad óptima.
              </p>
            </div>
          </div>
        )}
      </div>

      <div className="mt-3 text-[10px] text-slate-400 bg-slate-950/60 p-2.5 rounded border border-slate-800/80 flex items-start gap-1.5">
        <ShieldCheck className="w-4 h-4 text-emerald-400 shrink-0" />
        <span>
          <strong>Diferencia Operativa:</strong> Mientras que un microcontrolador Arduino ejecuta código rígido secuencial directo, un sistema de IA aprende y se auto-corrige adaptándose a terrenos aleatorios.
        </span>
      </div>
    </div>
  );
}

import React, { useState } from "react";
import { Compass, Eye, ShieldAlert, Timer, Wifi, RefreshCw } from "lucide-react";

export default function SensoresSim() {
  const [sensorType, setSensorType] = useState<"ultra" | "gyro" | "feedback">("ultra");
  
  // Ultrasonic variables
  const [distanceCm, setDistanceCm] = useState(80); // 2 to 200 cm
  
  // Gyroscope variables
  const [boardTilt, setBoardTilt] = useState(15); // -45 to 45 degrees
  
  // Feedback loop step tracking
  const [feedbackState, setFeedbackState] = useState<"idle" | "reading" | "processing" | "acting">("idle");
  const [feedbackLogs, setFeedbackLogs] = useState<string[]>(["Bucle de control iniciado. Esperando estímulo..."]);

  // Math helper for ultrasonic sound travel time
  // Speed of sound = 343 m/s = 0.0343 cm/microsecond
  // Round trip time t = 2 * Distance / 0.0343
  const soundSpeed = 0.0343; // cm/us
  const roundTripTimeUs = Math.round((2 * distanceCm) / soundSpeed);

  const handleTiltReset = () => {
    setBoardTilt(0);
  };

  const runFeedbackStep = () => {
    if (feedbackState === "idle") {
      setFeedbackState("reading");
      setFeedbackLogs((prev) => [
        ...prev,
        `[LECTURA] Sensor de ultrasonido lee proximidad crítica a ${distanceCm}cm.`
      ]);
    } else if (feedbackState === "reading") {
      setFeedbackState("processing");
      const decision = distanceCm < 50 ? "FRENO DE EMERGENCIA REQUERIDO" : "Ruta libre despejada";
      setFeedbackLogs((prev) => [
        ...prev,
        `[PROCESAMIENTO] Microcontrolador evalúa umbral (Umbral: 50cm). Decisión: ${decision}.`
      ]);
    } else if (feedbackState === "processing") {
      setFeedbackState("acting");
      const action = distanceCm < 50 ? "Motores detenidos al 100% (Pin 6: LOW)" : "Motores continúan a 150 RPM";
      setFeedbackLogs((prev) => [
        ...prev,
        `[ACCIÓN] Servofreno activado. Acción: ${action}.`
      ]);
    } else {
      setFeedbackState("idle");
      setFeedbackLogs(["Ciclo cerrado completado de manera exitosa. Reiniciando bucle continuo..."]);
    }
  };

  return (
    <div className="bg-slate-900 border border-slate-700/80 rounded-xl p-5 shadow-xl text-slate-100 flex flex-col h-full justify-between">
      <div>
        <div className="flex items-center justify-between border-b border-slate-800 pb-3 mb-4">
          <span className="text-xs uppercase tracking-widest text-rose-400 font-mono font-bold">● VISTA, TACTO Y EQUILIBRIO</span>
          <span className="bg-rose-950 text-rose-300 text-[10px] px-2 py-0.5 rounded border border-rose-800 font-mono">
            Sistemas Sensoriales
          </span>
        </div>

        {/* Tab selection */}
        <div className="grid grid-cols-3 gap-1 bg-slate-950 p-1 rounded-lg mb-4">
          <button
            onClick={() => setSensorType("ultra")}
            className={`py-1.5 rounded text-xs font-mono transition-all ${
              sensorType === "ultra"
                ? "bg-rose-600 text-white font-bold"
                : "bg-transparent text-slate-400 hover:text-slate-200"
            }`}
          >
            Ultrasonido
          </button>
          <button
            onClick={() => setSensorType("gyro")}
            className={`py-1.5 rounded text-xs font-mono transition-all ${
              sensorType === "gyro"
                ? "bg-rose-600 text-white font-bold"
                : "bg-transparent text-slate-400 hover:text-slate-200"
            }`}
          >
            IMU (Giroscopio)
          </button>
          <button
            onClick={() => setSensorType("feedback")}
            className={`py-1.5 rounded text-xs font-mono transition-all ${
              sensorType === "feedback"
                ? "bg-rose-600 text-white font-bold"
                : "bg-transparent text-slate-400 hover:text-slate-200"
            }`}
          >
            Lazo Cerrado
          </button>
        </div>

        {/* Ultrasonic screen */}
        {sensorType === "ultra" && (
          <div className="space-y-4 animate-fadeIn">
            <div className="bg-slate-950 border border-slate-800 rounded-lg p-4 flex flex-col items-center justify-center relative min-h-40 overflow-hidden">
              <span className="absolute top-2 left-2 text-[9px] font-mono text-slate-500">CONCEPTO DE TIEMPO DE VUELO (TOF)</span>

              {/* Ping Soundwave graphics animation based on slider distance */}
              <div className="w-full h-20 relative flex items-center bg-slate-900/40 rounded border border-slate-900 mt-2">
                {/* Ultrasonic sensor device */}
                <div className="w-12 h-10 bg-slate-800 border border-slate-600 rounded flex items-center justify-around px-1 font-mono shrink-0 relative z-10">
                  <div className="w-4 h-4 rounded-full bg-slate-950 border border-indigo-500 flex items-center justify-center text-[7px] text-slate-400">T</div>
                  <div className="w-4 h-4 rounded-full bg-slate-950 border border-indigo-500 flex items-center justify-center text-[7px] text-slate-400">R</div>
                </div>

                {/* Ultrasonic Wave simulation */}
                <div className="absolute left-12 right-0 h-10 flex items-center z-0">
                  {/* Yellow wave expanding */}
                  <div 
                    className="h-full border-r-2 border-dashed border-rose-500/40 opacity-80"
                    style={{ width: `${distanceCm * 0.9}px` }}
                  ></div>
                  
                  {/* Bouncing sonar effect */}
                  <div className="animate-ping w-4 h-4 rounded-full bg-rose-500/20 absolute" style={{ left: `${distanceCm * 0.9}px` }}></div>
                </div>

                {/* Wall Obstacle */}
                <div 
                  className="w-4 h-16 bg-slate-400 border border-slate-300 rounded-sm shadow-md absolute z-10 flex items-center justify-center text-slate-900 text-[8px] font-bold"
                  style={{ left: `${distanceCm * 0.9 + 50}px` }}
                >
                  🧱
                </div>
              </div>

              {/* Microseconds calculator */}
              <div className="grid grid-cols-2 gap-4 w-full mt-3 pt-3 border-t border-slate-900 text-center text-xs font-mono">
                <div>
                  <div className="text-slate-500 text-[9px] flex items-center justify-center gap-1">
                    <Wifi className="w-3 h-3 text-rose-400" /> DISTANCIA FISICA
                  </div>
                  <div className="text-rose-400 font-bold text-sm">{distanceCm} cm</div>
                </div>
                <div>
                  <div className="text-slate-500 text-[9px] flex items-center justify-center gap-1">
                    <Timer className="w-3 h-3 text-indigo-400" /> TIEMPO ECO DE RETORNO ($t$)
                  </div>
                  <div className="text-indigo-400 font-bold text-sm">{roundTripTimeUs} μs</div>
                </div>
              </div>
            </div>

            {/* Ultrasonic Controls */}
            <div className="bg-slate-950/40 p-3.5 rounded-lg border border-slate-800 space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-xs text-slate-300 font-bold">
                  Desplazar Muro de Obstáculo
                </span>
                <span className="text-rose-400 font-mono text-xs font-bold">{distanceCm}cm</span>
              </div>
              <input
                type="range"
                min="5"
                max="200"
                value={distanceCm}
                onChange={(e) => setDistanceCm(Number(e.target.value))}
                className="w-full accent-rose-500 h-1.5 bg-slate-800 rounded-lg cursor-pointer"
              />
              <div className="flex justify-between gap-1">
                {[10, 30, 50, 100, 200].map((dist) => (
                  <button
                    key={dist}
                    onClick={() => setDistanceCm(dist)}
                    className="flex-1 py-1 bg-slate-900 text-slate-400 border border-slate-800 hover:bg-slate-800 rounded text-[10px] font-mono"
                  >
                    {dist}cm
                  </button>
                ))}
              </div>
              <p className="text-[10px] text-slate-400 leading-normal">
                Fórmula Acústica: El robot calcula la distancia midiendo el tiempo de vuelo del pulso sonoro: <code className="text-indigo-300 font-mono">D = (Tiempo * 0.0343) / 2</code>. Compruébalo moviendo el muro y leyendo el retraso de retorno calculado.
              </p>
            </div>
          </div>
        )}

        {/* Gyroscope Screen */}
        {sensorType === "gyro" && (
          <div className="space-y-4 animate-fadeIn">
            <div className="bg-slate-950 border border-slate-800 rounded-lg p-4 flex flex-col items-center justify-center relative min-h-40">
              <span className="absolute top-2 left-2 text-[9px] font-mono text-slate-500">BALANCE INERCIAL (PROPIOCEPCIÓN)</span>

              {/* 3D-like tilting board with Drone or Human balancer */}
              <div className="w-full h-24 flex items-center justify-center">
                <div 
                  className="w-48 h-8 rounded-lg bg-indigo-950 border-2 border-indigo-400 relative flex items-center justify-between px-3 transition-transform duration-100 shadow-lg"
                  style={{ transform: `rotate(${boardTilt}deg)` }}
                >
                  {/* Propellers representing drone motors countering tilt */}
                  <div className="w-8 h-2 bg-slate-400 border border-white animate-pulse rounded absolute -left-4 -top-3"></div>
                  <div className="w-8 h-2 bg-slate-400 border border-white animate-pulse rounded absolute -right-4 -top-3"></div>
                  
                  <div className="w-3 h-3 rounded-full bg-red-500 border border-white"></div>
                  <span className="text-[9px] font-mono text-indigo-200 font-bold">DRONE COMPENSATOR</span>
                  <div className="w-3 h-3 rounded-full bg-red-500 border border-white"></div>

                  {/* Bubble level indicator */}
                  <div className="absolute left-1/2 -top-5 -translate-x-1/2 w-14 h-4 bg-slate-900 rounded border border-slate-700 flex items-center">
                    <div 
                      className="w-3 h-3 rounded-full bg-emerald-400 border border-slate-900 transition-all duration-75"
                      style={{ marginLeft: `${18 + (boardTilt * 0.4)}px` }}
                    ></div>
                  </div>
                </div>
              </div>

              {/* Gyro HUD values */}
              <div className="grid grid-cols-3 gap-2 w-full mt-2 pt-2 border-t border-slate-900 text-center text-xs font-mono">
                <div>
                  <div className="text-slate-500 text-[8px]">ÁNGULO INCLINADO</div>
                  <div className="text-rose-400 font-bold">{boardTilt}°</div>
                </div>
                <div>
                  <div className="text-slate-500 text-[8px]">ACELERACIÓN GRAVEDAD G</div>
                  <div className="text-indigo-400 font-bold">{(9.81 * Math.sin((boardTilt * Math.PI) / 180)).toFixed(2)} m/s²</div>
                </div>
                <div>
                  <div className="text-slate-500 text-[8px]">ESFUERZO PID</div>
                  <div className="text-emerald-400 font-bold">{Math.round(-boardTilt * 3.2)}%</div>
                </div>
              </div>
            </div>

            {/* Gyro controls */}
            <div className="bg-slate-950/40 p-3.5 rounded-lg border border-slate-800 space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-xs text-slate-300 font-bold flex items-center gap-1">
                  <Compass className="w-4 h-4 text-rose-500" /> Fuerza de perturbación externa (Inclinación)
                </span>
                <span className="text-rose-400 font-mono text-xs font-bold">{boardTilt}°</span>
              </div>
              <input
                type="range"
                min="-45"
                max="45"
                value={boardTilt}
                onChange={(e) => setBoardTilt(Number(e.target.value))}
                className="w-full accent-rose-500 h-1.5 bg-slate-800 rounded-lg cursor-pointer"
              />
              <div className="flex gap-2">
                <button
                  onClick={() => setBoardTilt(-30)}
                  className="flex-1 py-1 bg-slate-950 text-slate-400 border border-slate-800 hover:bg-slate-800 rounded text-[10px] font-mono"
                >
                  Inclinación Izq (-30°)
                </button>
                <button
                  onClick={handleTiltReset}
                  className="flex-1 py-1 bg-rose-950 text-rose-300 border border-rose-800 hover:bg-rose-900 rounded text-[10px] font-mono font-bold"
                >
                  Restablecer Equilibrio (0°)
                </button>
                <button
                  onClick={() => setBoardTilt(30)}
                  className="flex-1 py-1 bg-slate-950 text-slate-400 border border-slate-800 hover:bg-slate-800 rounded text-[10px] font-mono"
                >
                  Inclinación Der (+30°)
                </button>
              </div>
              <p className="text-[10px] text-slate-400 leading-normal">
                Explicación Propioceptiva: El acelerómetro detecta las variaciones vectoriales de gravedad, y el giroscopio calcula la rapidez con la que rota, permitiendo al sistema enviar fuerza correctiva de manera inmediata.
              </p>
            </div>
          </div>
        )}

        {/* Closed Loop / Feedback Screen */}
        {sensorType === "feedback" && (
          <div className="space-y-4 animate-fadeIn">
            <div className="bg-slate-950 border border-slate-800 rounded-lg p-3 min-h-[160px] flex flex-col justify-between">
              <span className="text-[9px] font-mono text-slate-500 block mb-1">EL BUCLE DE RETROALIMENTACIÓN CONTINUA (FEEDBACK LOOP)</span>
              
              {/* Dynamic steps map */}
              <div className="grid grid-cols-3 gap-2.5 my-2">
                <div className={`p-2 rounded border text-center transition-all ${
                  feedbackState === "reading" 
                    ? "bg-rose-950/60 border-rose-400 text-rose-200 font-bold scale-105" 
                    : "bg-slate-900 border-slate-800 text-slate-400"
                }`}>
                  <div className="text-[9px] font-mono">PASO 1</div>
                  <div className="text-[10px] font-bold">1. LECTURA</div>
                  <div className="text-[8px] text-slate-500">Mide variable</div>
                </div>

                <div className={`p-2 rounded border text-center transition-all ${
                  feedbackState === "processing" 
                    ? "bg-indigo-950/60 border-indigo-400 text-indigo-200 font-bold scale-105" 
                    : "bg-slate-900 border-slate-800 text-slate-400"
                }`}>
                  <div className="text-[9px] font-mono">PASO 2</div>
                  <div className="text-[10px] font-bold">2. PROCESO</div>
                  <div className="text-[8px] text-slate-500">Evalúa datos</div>
                </div>

                <div className={`p-2 rounded border text-center transition-all ${
                  feedbackState === "acting" 
                    ? "bg-emerald-950/60 border-emerald-400 text-emerald-200 font-bold scale-105" 
                    : "bg-slate-900 border-slate-800 text-slate-400"
                }`}>
                  <div className="text-[9px] font-mono">PASO 3</div>
                  <div className="text-[10px] font-bold">3. ACCIÓN</div>
                  <div className="text-[8px] text-slate-500">Mueve actuador</div>
                </div>
              </div>

              {/* Output live Logs console */}
              <div className="bg-black/80 font-mono text-[9px] p-2 rounded text-emerald-400 h-20 overflow-y-auto space-y-1 border border-slate-900">
                {feedbackLogs.map((log, i) => (
                  <div key={i} className="leading-relaxed">{log}</div>
                ))}
              </div>
            </div>

            {/* Controls for feedback loop */}
            <div className="bg-slate-950/40 p-3.5 rounded-lg border border-slate-800 space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-xs text-slate-300 font-bold">
                  Simular Un Ciclo del Bucle
                </span>
                <span className="bg-rose-950 text-rose-300 border border-rose-800 text-[9px] px-1.5 py-0.5 rounded font-mono uppercase tracking-wider">
                  {feedbackState.toUpperCase()}
                </span>
              </div>

              <div className="flex gap-2">
                <button
                  onClick={runFeedbackStep}
                  className="w-full py-2 bg-rose-600 hover:bg-rose-500 text-white font-bold rounded text-xs transition-all flex items-center justify-center gap-2"
                >
                  <RefreshCw className="w-4 h-4 animate-spin-slow" />
                  {feedbackState === "idle" && "Iniciar Lectura Sensorial"}
                  {feedbackState === "reading" && "Pasar a Fase de Decisiones"}
                  {feedbackState === "processing" && "Pasar a Actuación en Motores"}
                  {feedbackState === "acting" && "Reiniciar Bucle Cerrado"}
                </button>
              </div>

              <p className="text-[10px] text-slate-400 leading-normal">
                Nota importante: El ciclo se ejecuta de manera constante a velocidades de milisegundos, garantizando que el robot no sea ciego ante cambios medioambientales bruscos.
              </p>
            </div>
          </div>
        )}
      </div>

      <div className="mt-3 text-[10px] text-slate-400 bg-slate-950/60 p-2.5 rounded border border-slate-800/80 flex items-start gap-1.5">
        <ShieldAlert className="w-4 h-4 text-amber-500 shrink-0" />
        <span>
          <strong>Diferencia Crítica:</strong> Los sensores exteroceptivos actúan midiendo el <em>exterior</em>, mientras que la propiocepción analiza los estados y fuerzas del propio robot interna y activamente.
        </span>
      </div>
    </div>
  );
}

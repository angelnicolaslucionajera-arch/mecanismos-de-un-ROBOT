import React, { useState, useEffect } from "react";
import { Bolt, Zap, Settings2, ShieldCheck, Gauge } from "lucide-react";

export default function ActuadoresSim() {
  const [activeTab, setActiveTab] = useState<"dc" | "servo" | "fluids">("dc");
  
  // DC variables
  const [dcVoltage, setDcVoltage] = useState(6); // 0 to 12V
  const [dcRotationAngle, setDcRotationAngle] = useState(0);
  
  // Servo variables
  const [servoTarget, setServoTarget] = useState(90); // 0 to 180 degrees
  const [servoCurrent, setServoCurrent] = useState(90);

  // Fluid variables
  const [fluidType, setFluidType] = useState<"pneu" | "hydra">("pneu");
  const [pressureBar, setPressureBar] = useState(4); // neumático (1-8 bar), hidráulico (10-250 bar)
  const [pistonExt, setPistonExt] = useState(30); // 0 to 100%

  // Simulation frame ticker for DC Motor spin
  useEffect(() => {
    let animationId: number;
    const update = () => {
      // Speed proportional to voltage (6V is moderate, 12V is blazing)
      const speed = dcVoltage * 1.5;
      setDcRotationAngle((prev) => (prev + speed) % 360);
      animationId = requestAnimationFrame(update);
    };
    if (activeTab === "dc" && dcVoltage > 0) {
      animationId = requestAnimationFrame(update);
    }
    return () => cancelAnimationFrame(animationId);
  }, [activeTab, dcVoltage]);

  // Smooth position trailing for Servomotor
  useEffect(() => {
    if (activeTab === "servo" && servoCurrent !== servoTarget) {
      const timer = setTimeout(() => {
        const step = (servoTarget - servoCurrent) * 0.15;
        if (Math.abs(step) < 0.5) {
          setServoCurrent(servoTarget);
        } else {
          setServoCurrent((prev) => prev + step);
        }
      }, 20);
      return () => clearTimeout(timer);
    }
  }, [activeTab, servoTarget, servoCurrent]);

  const getDCRpm = () => Math.round(dcVoltage * 250);
  const getDCCurrent = () => (dcVoltage * 0.18).toFixed(2);

  const getPistonForce = () => {
    if (fluidType === "pneu") {
      // area of typical pneumatic piston * pressure
      // force in Newton, say 10 to 80 N
      return Math.round(pressureBar * 12.5);
    } else {
      // hydraulic pressure is massive
      return Math.round(pressureBar * 180);
    }
  };

  const getMaxWeightLifting = () => {
    const forceN = getPistonForce();
    // converted to kg = Force / 9.8
    return (forceN / 9.81).toFixed(1);
  };

  return (
    <div className="bg-slate-900 border border-slate-700/80 rounded-xl p-5 shadow-xl text-slate-100 flex flex-col h-full justify-between">
      <div>
        <div className="flex items-center justify-between border-b border-slate-800 pb-3 mb-4">
          <span className="text-xs uppercase tracking-widest text-amber-400 font-mono font-bold">● LABORATORIO DE ACTUADORES</span>
          <span className="bg-amber-950 text-amber-300 text-[10px] px-2 py-0.5 rounded border border-amber-800 font-mono">
            Músculos del Robot
          </span>
        </div>

        {/* Tab Navigation selectors */}
        <div className="grid grid-cols-3 gap-1 bg-slate-950 p-1 rounded-lg mb-4">
          <button
            onClick={() => setActiveTab("dc")}
            className={`py-1.5 rounded text-xs font-mono transition-all ${
              activeTab === "dc"
                ? "bg-amber-600 text-white font-bold"
                : "bg-transparent text-slate-400 hover:text-slate-200"
            }`}
          >
            Motor DC
          </button>
          <button
            onClick={() => setActiveTab("servo")}
            className={`py-1.5 rounded text-xs font-mono transition-all ${
              activeTab === "servo"
                ? "bg-amber-600 text-white font-bold"
                : "bg-transparent text-slate-400 hover:text-slate-200"
            }`}
          >
            Servomotor
          </button>
          <button
            onClick={() => setActiveTab("fluids")}
            className={`py-1.5 rounded text-xs font-mono transition-all ${
              activeTab === "fluids"
                ? "bg-amber-600 text-white font-bold"
                : "bg-transparent text-slate-400 hover:text-slate-200"
            }`}
          >
            Fluidos
          </button>
        </div>

        {/* DC Motor Visualizer */}
        {activeTab === "dc" && (
          <div className="space-y-4 animate-fadeIn">
            <div className="bg-slate-950 border border-slate-800 rounded-lg p-4 flex flex-col items-center justify-center relative min-h-40">
              <span className="absolute top-2 left-2 text-[9px] font-mono text-slate-500">RUEDAS Y HÉLICES (VELOCIDAD CONTINUA)</span>
              
              {/* Spinning Motor visualization */}
              <div className="relative w-28 h-28 flex items-center justify-center">
                {/* Outter stator casing */}
                <div className="absolute inset-0 rounded-full border-4 border-slate-700 bg-slate-900 shadow-[inset_0_0_12px_rgba(0,0,0,0.8)]"></div>
                
                {/* Copper coil static field wrap */}
                <div className="absolute top-1 left-1.5 right-1.5 h-4 bg-orange-600/30 rounded-full blur-[1px]"></div>
                <div className="absolute bottom-1 left-1.5 right-1.5 h-4 bg-orange-600/30 rounded-full blur-[1px]"></div>
                
                {/* Motor Shaft Spinning Rotor */}
                <div 
                  className="w-16 h-16 rounded-full border-2 border-slate-500 bg-slate-800 relative shadow-md flex items-center justify-center"
                  style={{ transform: `rotate(${dcRotationAngle}deg)` }}
                >
                  <div className="w-1.5 h-16 bg-slate-400 absolute"></div>
                  <div className="w-16 h-1.5 bg-slate-400 absolute"></div>
                  <div className="w-4 h-4 rounded-full bg-amber-500 border border-slate-900 absolute"></div>
                  <div className="absolute -top-3 w-3 h-3 rounded-full bg-rose-500 border border-white"></div> {/* Dot for tracking speed */}
                </div>
              </div>

              {/* HUD Speed indicators */}
              <div className="grid grid-cols-3 gap-4 w-full mt-4 pt-3 border-t border-slate-900 text-center text-xs font-mono">
                <div>
                  <div className="text-slate-500 text-[9px]">VOLTAJE</div>
                  <div className="text-amber-400 font-bold">{dcVoltage} V</div>
                </div>
                <div>
                  <div className="text-slate-500 text-[9px]">RPM MÁX</div>
                  <div className="text-indigo-400 font-bold">{getDCRpm()}</div>
                </div>
                <div>
                  <div className="text-slate-500 text-[9px]">CORRIENTE</div>
                  <div className="text-emerald-400 font-bold">{getDCCurrent()}A</div>
                </div>
              </div>
            </div>

            {/* DC Motor Controls */}
            <div className="bg-slate-950/40 p-3.5 rounded-lg border border-slate-800 space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-xs text-slate-300 font-bold flex items-center gap-1">
                  <Bolt className="w-4 h-4 text-amber-500" /> Voltaje de Batería (Velocidad)
                </span>
                <span className="text-amber-400 font-mono text-xs font-bold">{dcVoltage}V CC</span>
              </div>
              <input
                type="range"
                min="0"
                max="12"
                step="1"
                value={dcVoltage}
                onChange={(e) => setDcVoltage(Number(e.target.value))}
                className="w-full accent-amber-500 h-1.5 bg-slate-800 rounded-lg cursor-pointer"
              />
              <div className="flex justify-between gap-1">
                {[0, 3, 6, 9, 12].map((v) => (
                  <button
                    key={v}
                    onClick={() => setDcVoltage(v)}
                    className="flex-1 py-1 bg-slate-900 text-slate-400 border border-slate-800 hover:bg-slate-800 rounded text-[10px] font-mono"
                  >
                    {v}V
                  </button>
                ))}
              </div>
              <p className="text-[10px] text-slate-400 leading-normal">
                Nota Clave: Los motores DC giran infinitamente si reciben corriente. Su velocidad responde de manera lineal a la tensión, pero son ineptos para controlar ángulos exactos porque carecen de encoder sensor.
              </p>
            </div>
          </div>
        )}

        {/* Servomotor Visualizer */}
        {activeTab === "servo" && (
          <div className="space-y-4 animate-fadeIn">
            <div className="bg-slate-950 border border-slate-800 rounded-lg p-4 flex flex-col items-center justify-center relative min-h-4
            0">
              <span className="absolute top-2 left-2 text-[9px] font-mono text-slate-500">CONTROL DE ÁNGULO Y POSICIONAMIENTO</span>

              {/* Graphic Representation of Servo and Mechanical Gripper */}
              <div className="relative w-full h-24 flex items-center justify-center">
                <svg className="w-48 h-full" viewBox="0 0 160 80">
                  {/* Servo Case */}
                  <rect x="55" y="40" width="50" height="30" rx="3" fill="#1e293b" stroke="#475569" strokeWidth="2" />
                  <rect x="50" y="36" width="60" height="4" rx="1" fill="#0f172a" />
                  
                  {/* Center Horn rotating */}
                  <g transform={`translate(80, 40) rotate(${servoCurrent - 90})`}>
                    {/* Active rotating arm */}
                    <rect x="-6" y="-30" width="12" height="35" rx="3" fill="#cbd5e1" stroke="#334155" strokeWidth="1" />
                    <circle cx="0" cy="0" r="10" fill="#0f172a" stroke="#f59e0b" strokeWidth="2" />
                    
                    {/* Direction arrow */}
                    <line x1="0" y1="0" x2="0" y2="-25" stroke="#ef4444" strokeWidth="1.5" />
                    <polygon points="0,-28 -3,-24 3,-24" fill="#ef4444" />
                    <circle cx="0" cy="-18" r="1.5" fill="white" />
                  </g>

                  {/* Left claw hinge */}
                  <g transform={`translate(55, 30)`}>
                    <line x1="0" y1="0" x2="-20" y2="-10" stroke="#475569" strokeWidth="3" />
                  </g>
                  {/* Right claw hinge */}
                  <g transform={`translate(105, 30)`}>
                    <line x1="0" y1="0" x2="20" y2="-10" stroke="#475569" strokeWidth="3" />
                  </g>

                  {/* Angular protractor scale on background */}
                  <path d="M 30,40 A 50,50 0 0,1 130,40" fill="none" stroke="#334155" strokeWidth="1" strokeDasharray="3,3" />
                  
                  {/* Target and current indicator dots */}
                  <circle cx={80 + 50 * Math.cos((servoTarget * Math.PI) / 180)} cy={40 - 50 * Math.sin((servoTarget * Math.PI) / 180)} r="3" fill="#f59e0b" />
                  <circle cx={80 + 50 * Math.cos((servoCurrent * Math.PI) / 180)} cy={40 - 50 * Math.sin((servoCurrent * Math.PI) / 180)} r="2" fill="#ef4444" />
                </svg>
              </div>

              {/* Angle Feedback Panel */}
              <div className="grid grid-cols-2 gap-4 w-full mt-2 pt-2 border-t border-slate-900 text-center text-xs font-mono">
                <div>
                  <div className="text-slate-500 text-[9px]">ÁNGULO SOLICITADO</div>
                  <div className="text-amber-400 font-bold">{servoTarget}°</div>
                </div>
                <div>
                  <div className="text-slate-500 text-[9px]">RETROALIMENTACIÓN REAL</div>
                  <div className="text-sky-400 font-bold">{Math.round(servoCurrent)}°</div>
                </div>
              </div>
            </div>

            {/* Servomotor Controls */}
            <div className="bg-slate-950/40 p-3.5 rounded-lg border border-slate-800 space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-xs text-slate-300 font-bold flex items-center gap-1">
                  <Settings2 className="w-4 h-4 text-amber-500" /> Posicionador Angular Preciso
                </span>
                <span className="text-amber-400 font-mono text-xs font-bold">{servoTarget}° / 180°</span>
              </div>
              <input
                type="range"
                min="0"
                max="180"
                step="1"
                value={servoTarget}
                onChange={(e) => setServoTarget(Number(e.target.value))}
                className="w-full accent-amber-500 h-1.5 bg-slate-800 rounded-lg cursor-pointer"
              />
              <div className="flex gap-1">
                {[0, 45, 90, 135, 180].map((angle) => (
                  <button
                    key={angle}
                    onClick={() => setServoTarget(angle)}
                    className="flex-1 py-1 bg-slate-900 text-slate-400 border border-slate-800 hover:bg-slate-800 rounded text-[10px] font-mono"
                  >
                    {angle}°
                  </button>
                ))}
              </div>
              <p className="text-[10px] text-slate-400 leading-normal">
                Disparadores rápidos: Selecciona ángulos arriba para forzar una maniobra exacta del codo del robot. El sensor interno (potenciómetro) detendrá y bloqueará el servomotor en esa posición, resistiendo fuerzas externas.
              </p>
            </div>
          </div>
        )}

        {/* Pneumatics & Hydraulics Visualizer */}
        {activeTab === "fluids" && (
          <div className="space-y-4 animate-fadeIn">
            <div className="bg-slate-950 border border-slate-800 rounded-lg p-4 flex flex-col justify-center relative min-h-40">
              <span className="absolute top-2 left-2 text-[9px] font-mono text-slate-500">MÚSCULOS DE POTENCIA FLUIDA</span>
              
              {/* Toggle Fluid selector */}
              <div className="flex justify-center mb-3">
                <div className="inline-flex rounded-md p-0.5 bg-slate-900 border border-slate-800">
                  <button
                    onClick={() => { setFluidType("pneu"); setPressureBar(6); }}
                    className={`px-3 py-1 text-[10px] font-mono rounded ${
                      fluidType === "pneu" ? "bg-amber-600 text-white" : "text-slate-400 hover:text-white"
                    }`}
                  >
                    Neumático (Aire)
                  </button>
                  <button
                    onClick={() => { setFluidType("hydra"); setPressureBar(150); }}
                    className={`px-3 py-1 text-[10px] font-mono rounded ${
                      fluidType === "hydra" ? "bg-amber-600 text-white" : "text-slate-400 hover:text-white"
                    }`}
                  >
                    Hidráulico (Aceite)
                  </button>
                </div>
              </div>

              {/* Graphic of Piston and Heavy Vault Box */}
              <div className="relative w-full h-20 flex items-center px-4 bg-slate-900/60 rounded border border-slate-900 mb-2">
                {/* Cylinder block */}
                <rect className="w-16 h-8 bg-slate-700 border border-slate-500 rounded-l flex items-center justify-end px-2 text-[8px] font-mono text-slate-400">
                  {fluidType === "pneu" ? "COMPR. AIR" : "OIL REQ"}
                </rect>
                
                {/* Piston shaft extending right */}
                <div 
                  className="h-2 bg-slate-300 relative transition-all duration-300 border-y border-slate-400"
                  style={{ width: `${pistonExt * 0.8 + 10}px` }}
                >
                  {/* Piston head plunger */}
                  <div className="absolute right-0 -top-2 w-2 h-6 bg-amber-500 border border-slate-900"></div>
                </div>

                {/* Heavy Box being pushed */}
                <div 
                  className="bg-slate-800 border-2 border-slate-600 rounded p-1 w-14 h-14 flex flex-col items-center justify-center transition-all duration-300"
                  style={{ marginLeft: `${pistonExt * 0.8}px` }}
                >
                  <Gauge className="w-4 h-4 text-red-400" />
                  <span className="text-[8px] font-mono text-slate-300 font-bold">CARGA</span>
                  <span className="text-[9px] font-mono text-amber-400">{fluidType === "pneu" ? `${getMaxWeightLifting()} kg` : `${getMaxWeightLifting()} kg`}</span>
                </div>
              </div>

              {/* Telemetry panel */}
              <div className="grid grid-cols-2 gap-4 w-full pt-2 border-t border-slate-900 text-center text-xs font-mono">
                <div>
                  <div className="text-slate-500 text-[9px]">PRESIÓN DE OPERACIÓN</div>
                  <div className="text-amber-400 font-bold">{pressureBar} {fluidType === "pneu" ? "bar" : "bar"}</div>
                </div>
                <div>
                  <div className="text-slate-500 text-[9px]">FUERZA DE EMPUJE</div>
                  <div className="text-red-400 font-bold">{getPistonForce()} N</div>
                </div>
              </div>
            </div>

            {/* Controls for fluids */}
            <div className="bg-slate-950/40 p-3.5 rounded-lg border border-slate-800 space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-xs text-slate-300 font-bold">
                  Compresión de Fluido en Válvula
                </span>
                <span className="text-amber-400 font-mono text-xs font-bold">{pressureBar} bar</span>
              </div>
              <input
                type="range"
                min={fluidType === "pneu" ? "1" : "10"}
                max={fluidType === "pneu" ? "8" : "250"}
                step="1"
                value={pressureBar}
                onChange={(e) => setPressureBar(Number(e.target.value))}
                className="w-full accent-amber-500 h-1.5 bg-slate-800 rounded-lg cursor-pointer"
              />
              
              <div className="space-y-1">
                <div className="flex justify-between text-[11px] text-slate-400">
                  <span>Carrera del Pistón Hidráulico / Neumático:</span>
                  <span className="text-sky-400 font-mono">{pistonExt}%</span>
                </div>
                <input
                  type="range"
                  min="0"
                  max="100"
                  value={pistonExt}
                  onChange={(e) => setPistonExt(Number(e.target.value))}
                  className="w-full accent-sky-400 h-1.5 bg-slate-800 rounded-lg cursor-pointer"
                />
              </div>

              <p className="text-[10px] text-slate-400 leading-normal">
                {fluidType === "pneu" 
                  ? "Los sistemas neumáticos (aire) operan rápidamente y de forma muy limpia. Son ideales para pinzas industriales ligeras."
                  : "Los sistemas hidráulicos (aceite a presión extrema) son capaces de levantar camiones y chasis enteros con fuerza colosal, pero demandan depósitos gruesos y mangueras blindadas rígidas."
                }
              </p>
            </div>
          </div>
        )}
      </div>

      <div className="mt-3 text-[10px] text-slate-400 bg-slate-950/60 p-2.5 rounded border border-slate-800/80 flex items-start gap-1.5">
        <ShieldCheck className="w-4 h-4 text-emerald-400 shrink-0" />
        <span>
          <strong>Consejo de Robótica:</strong> Los servomotores utilizan circuitos de lazo cerrado (feedback) para reajustar los ejes de forma automática si sufren inclinaciones mecánicas accidentales.
        </span>
      </div>
    </div>
  );
}

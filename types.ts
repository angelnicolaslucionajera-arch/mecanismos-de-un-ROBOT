import React, { useState } from "react";
import { Award, CheckCircle, HelpCircle, Heart, Star, Sparkles, AlertCircle } from "lucide-react";

interface Mission {
  id: string;
  name: string;
  description: string;
  requiredClass: string;
  idealEslabon: string;
  idealActuador: string;
  idealSensor: string;
  successMessage: string;
  failExplain: string;
}

const MISSIONS: Mission[] = [
  {
    id: "m1",
    name: "Cirugía en Columna Vertebral",
    description: "Operar con precisión milimétrica el fémur o la columna de un paciente reduciendo sangrado.",
    requiredClass: "Médico / Alta Precisión",
    idealEslabon: "Fibra de Carbono",
    idealActuador: "Servomotor Preciso",
    idealSensor: "Cámara inteligente con IA",
    successMessage: "¡Excelente! Has diseñado un asistente DaVinci perfecto. La fibra de carbono elimina peso inercial, los servomotores rotan a ángulos exactos de micras y la cámara con IA guía el bisturí piezoeléctrico con total seguridad.",
    failExplain: "Fallo de precisión: No puedes usar plástico estructural ni motores DC para penetrar tejidos humanos sin control angular cerrado, causaría traumas mayores."
  },
  {
    id: "m2",
    name: "Reparto de Comida Caliente en Lluvia",
    description: "Soportar lluvia intensa y navegar por aceras con charcos esquivando transeúntes autónomamente.",
    requiredClass: "Servicio Delivery",
    idealEslabon: "Aluminio",
    idealActuador: "Motor DC continuo",
    idealSensor: "Ultrasonido ToF acústico",
    successMessage: "¡Logrado! Chasis rígido de aluminio estanco, ruedas impulsadas por veloces motores DC rotatorios continuos y sensor de ultrasonido para eludir obstáculos de acera a tiempo.",
    failExplain: "Costo excesivo o inoperancia: Usar servomotores de rango limitado a 180° impediría que las ruedas giren continuamente, frenando el rover en el asfalto."
  },
  {
    id: "m3",
    name: "Soldar Chasis de Auto de 300kg",
    description: "Sostener y soldar con arco eléctrico pesado un chasis de 300 kg con un ciclo ininterrumpido.",
    requiredClass: "Industrial Pesado",
    idealEslabon: "Aluminio",
    idealActuador: "Pistón de Fluidos",
    idealSensor: "Sensor de Presión FSR",
    successMessage: "¡Fuerza Bruta Óptima! Logrado con actuadores hidráulicos/neumáticos masivos, chasis de aluminio blindado rígido y FSR sensibles para sujetar la pesada lámina sin abollar el guardabarros.",
    failExplain: "Insuficiencia física: El plástico o los micromotores DC se triturarían instantáneamente bajo el peso de 300 kg de metal acerado de chasis industrial."
  },
  {
    id: "m4",
    name: "Clase de Scratch Escolar",
    description: "Fomentar programación lógica en bloques para niños de primaria con costo accesible.",
    requiredClass: "Educativo",
    idealEslabon: "Plástico Modular",
    idealActuador: "Motor DC continuo",
    idealSensor: "Ultrasonido ToF acústico",
    successMessage: "¡Éxito Académico! Has configurado un excelente mBot o Lego Mindstorms. El plástico es seguro y barato, los dos motores DC mueven las ruedas baratas y el ultrasonido permite un código sencillo de evasión.",
    failExplain: "Inviabilidad presupuestaria: Enseñar Scratch con carísimos brazos de Fibra de Carbono o pistones de aceite a presión generaría deudas impagables para la escuela."
  }
];

export default function TiposSim() {
  const [activeType, setActiveType] = useState<"social" | "industrial" | "servicio" | "entre" | "edu">("social");
  
  // Game state
  const [selectedMissionId, setSelectedMissionId] = useState("m1");
  const [userEslabon, setUserEslabon] = useState("");
  const [userActuador, setUserActuador] = useState("");
  const [userSensor, setUserSensor] = useState("");
  const [evaluationResult, setEvaluationResult] = useState<{ status: "idle" | "success" | "fail"; text: string }>({
    status: "idle",
    text: ""
  });

  const activeMission = MISSIONS.find((m) => m.id === selectedMissionId) || MISSIONS[0];

  const handleAssembleAndTest = () => {
    if (!userEslabon || !userActuador || !userSensor) {
      setEvaluationResult({
        status: "fail",
        text: "Por favor, selecciona los 3 componentes (Eslabón, Actuador y Sensor) para probar la integración."
      });
      return;
    }

    if (
      userEslabon === activeMission.idealEslabon &&
      userActuador === activeMission.idealActuador &&
      userSensor === activeMission.idealSensor
    ) {
      setEvaluationResult({
        status: "success",
        text: activeMission.successMessage
      });
    } else {
      setEvaluationResult({
        status: "fail",
        text: activeMission.failExplain
      });
    }
  };

  const getRobotStats = () => {
    switch (activeType) {
      case "social":
        return { precision: 80, fuerza: 15, costo: 90, adapt: 95 };
      case "industrial":
        return { precision: 98, fuerza: 99, costo: 95, adapt: 30 };
      case "servicio":
        return { precision: 75, fuerza: 40, costo: 60, adapt: 85 };
      case "entre":
        return { precision: 60, fuerza: 50, costo: 40, adapt: 70 };
      case "edu":
        return { precision: 45, fuerza: 10, costo: 15, adapt: 80 };
      default:
        return { precision: 50, fuerza: 50, costo: 50, adapt: 50 };
    }
  };

  const stats = getRobotStats();

  return (
    <div className="bg-slate-900 border border-slate-700/80 rounded-xl p-5 shadow-xl text-slate-100 flex flex-col h-full justify-between">
      <div>
        <div className="flex items-center justify-between border-b border-slate-800 pb-3 mb-4">
          <span className="text-xs uppercase tracking-widest text-emerald-400 font-mono font-bold">● TAXONOMÍA Y MONTAJE REAL</span>
          <span className="bg-emerald-950 text-emerald-300 text-[10px] px-2 py-0.5 rounded border border-emerald-800 font-mono">
            Especies de Robots
          </span>
        </div>

        {/* 5 Specific Robots catalog selectors */}
        <h4 className="text-xs text-slate-400 uppercase tracking-widest font-mono font-bold mb-2">1. Catálogo Técnico e Ilustraciones</h4>
        <div className="grid grid-cols-5 gap-1 bg-slate-1000 p-1 rounded-lg mb-4 text-center border border-slate-800">
          {[
            { id: "social", label: "Social", emoji: "🤖" },
            { id: "industrial", label: "Fabril", emoji: "🏭" },
            { id: "servicio", label: "Reparto", emoji: "📦" },
            { id: "entre", label: "Comb", emoji: "⚔️" },
            { id: "edu", label: "Acad", emoji: "🎓" }
          ].map((item) => (
            <button
              key={item.id}
              onClick={() => setActiveType(item.id as any)}
              className={`py-1 rounded flex flex-col items-center justify-center transition-all ${
                activeType === item.id
                  ? "bg-emerald-600 text-white font-bold scale-105"
                  : "bg-transparent text-slate-400 hover:text-slate-200"
              }`}
            >
              <span className="text-sm">{item.emoji}</span>
              <span className="text-[9px] font-mono mt-0.5">{item.label}</span>
            </button>
          ))}
        </div>

        {/* Specific Robot Render Block */}
        <div className="bg-slate-950 border border-slate-800 p-3 rounded-lg mb-4 relative min-h-36">
          {activeType === "social" && (
            <div className="flex gap-3 items-center animate-fadeIn">
              <div className="w-16 h-16 shrink-0 bg-slate-900 border border-emerald-500 rounded-full flex items-center justify-center text-3xl">
                👩‍💼
              </div>
              <div className="flex-1 text-slate-300">
                <h5 className="text-xs font-bold text-white uppercase">Robot de Recepción & Compañía (Social)</h5>
                <p className="text-[10px] text-slate-400 mt-1 leading-relaxed">
                  Equipado con cámaras avanzadas de expresión facial, reconocimiento sentimental e inteligencia lingüística. Comunes en vestíbulos de hoteles modernos y consultas terapéuticas guiando de forma amable.
                </p>
              </div>
            </div>
          )}

          {activeType === "industrial" && (
            <div className="flex gap-3 items-center animate-fadeIn">
              <div className="w-16 h-16 shrink-0 bg-slate-900 border border-emerald-500 rounded-full flex items-center justify-center text-3xl">
                🐕
              </div>
              <div className="flex-1 text-slate-300">
                <h5 className="text-xs font-bold text-white uppercase">Robot Industrial & Cobots ('Spot' / Brazos)</h5>
                <p className="text-[10px] text-slate-400 mt-1 leading-relaxed">
                  Diseñados para pintar chasis con pistola, soldar placas masivas o recopilar mapas térmicos de subestaciones de alto voltaje. Destaca por poseer una precisión repetitiva milimétrica e inmensa fuerza muscular.
                </p>
              </div>
            </div>
          )}

          {activeType === "servicio" && (
            <div className="flex gap-3 items-center animate-fadeIn">
              <div className="w-16 h-16 shrink-0 bg-slate-900 border border-emerald-500 rounded-full flex items-center justify-center text-3xl">
                🛒
              </div>
              <div className="flex-1 text-slate-300">
                <h5 className="text-xs font-bold text-white uppercase">Vehículos de Entrega & Rovers de Última Milla</h5>
                <p className="text-[10px] text-slate-400 mt-1 leading-relaxed">
                  Vehículos impermeables como Nuro o casetas de Amazon que transitan aceras con GPS satelital, lidares láser tridimensionales e infrarrojos de emergencia para llevar comida caliente de forma autónoma.
                </p>
              </div>
            </div>
          )}

          {activeType === "entre" && (
            <div className="flex gap-3 items-center animate-fadeIn">
              <div className="w-16 h-16 shrink-0 bg-slate-900 border border-emerald-500 rounded-full flex items-center justify-center text-3xl">
                🧸
              </div>
              <div className="flex-1 text-slate-300">
                <h5 className="text-xs font-bold text-white uppercase">Mecanismos de Entretenimiento (Mascotas / Combate)</h5>
                <p className="text-[10px] text-slate-400 mt-1 leading-relaxed">
                  Mascotas inteligentes con autoaprendizaje, robots bípedos que bailan e interactúan con sus dueños o inmensas estructuras de lucha competitiva construidos por empresas ficticias legendarias en cómics como Medabots.
                </p>
              </div>
            </div>
          )}

          {activeType === "edu" && (
            <div className="flex gap-3 items-center animate-fadeIn">
              <div className="w-16 h-16 shrink-0 bg-slate-900 border border-emerald-500 rounded-full flex items-center justify-center text-3xl">
                🤖
              </div>
              <div className="flex-1 text-slate-300">
                <h5 className="text-xs font-bold text-white uppercase">Plataformas Educativas (mBot, NXT, EV3)</h5>
                <p className="text-[10px] text-slate-400 mt-1 leading-relaxed">
                  Sencillos carros y manipuladores de plástico modulares, con codificación de bloques drag-and-drop tipo Scratch. Su fin clave es hacer accesible e indolora la inserción de la lógica robótica a estudiantes.
                </p>
              </div>
            </div>
          )}

          {/* Quick Stats Bars inside the active card */}
          <div className="grid grid-cols-4 gap-2 mt-3 pt-2.5 border-t border-slate-900 text-center text-[9px] font-mono">
            <div>
              <span className="text-slate-500">PRECISIÓN</span>
              <div className="w-full bg-slate-800 h-1.5 rounded mt-0.5 overflow-hidden">
                <div className="bg-emerald-500 h-full rounded transition-all duration-300" style={{ width: `${stats.precision}%` }}></div>
              </div>
              <span className="text-emerald-400">{stats.precision}%</span>
            </div>
            <div>
              <span className="text-slate-500">FUERZA</span>
              <div className="w-full bg-slate-800 h-1.5 rounded mt-0.5 overflow-hidden">
                <div className="bg-red-500 h-full rounded transition-all duration-300" style={{ width: `${stats.fuerza}%` }}></div>
              </div>
              <span className="text-red-400">{stats.fuerza}%</span>
            </div>
            <div>
              <span className="text-slate-500">PRESUPUESTO</span>
              <div className="w-full bg-slate-800 h-1.5 rounded mt-0.5 overflow-hidden">
                <div className="bg-amber-500 h-full rounded transition-all duration-300" style={{ width: `${stats.costo}%` }}></div>
              </div>
              <span className="text-amber-400">{stats.costo}%</span>
            </div>
            <div>
              <span className="text-slate-500">ADAPTABILIDAD</span>
              <div className="w-full bg-slate-800 h-1.5 rounded mt-0.5 overflow-hidden">
                <div className="bg-indigo-500 h-full rounded transition-all duration-300" style={{ width: `${stats.adapt}%` }}></div>
              </div>
              <span className="text-indigo-400">{stats.adapt}%</span>
            </div>
          </div>
        </div>

        {/* LABORATOPRIO DE ENSAMBLAJE (MATCH THE MISSION GAME) */}
        <div className="bg-slate-950 border border-slate-800 rounded-lg p-3">
          <div className="flex items-center gap-1.5 mb-2 border-b border-slate-900 pb-1">
            <Sparkles className="w-4 h-4 text-emerald-400" />
            <h5 className="text-xs font-bold text-slate-200">2. Laboratorio de Ensamblaje Estudiantil</h5>
          </div>

          <div className="space-y-2.5">
            <div>
              <label className="text-[10px] text-slate-500 block">SELECCIONA LA MISIÓN CIENTÍFICA:</label>
              <select
                value={selectedMissionId}
                onChange={(e) => {
                  setSelectedMissionId(e.target.value);
                  setEvaluationResult({ status: "idle", text: "" });
                }}
                className="w-full bg-slate-900 text-slate-200 hover:text-white border border-slate-800 rounded px-2 py-1 text-xs font-mono mt-0.5 focus:outline-none"
              >
                {MISSIONS.map((m) => (
                  <option key={m.id} value={m.id}>
                    {m.name} ({m.requiredClass})
                  </option>
                ))}
              </select>
              <p className="text-[9.5px] text-slate-400 mt-1">{activeMission.description}</p>
            </div>

            {/* Selection Grid for custom parts assembly */}
            <div className="grid grid-cols-3 gap-2">
              <div>
                <label className="text-[9px] text-slate-500 block">ESLABÓN (HUESO)</label>
                <select
                  value={userEslabon}
                  onChange={(e) => {
                    setUserEslabon(e.target.value);
                    setEvaluationResult({ status: "idle", text: "" });
                  }}
                  className="w-full bg-slate-900 text-[10px] text-slate-300 border border-slate-800 rounded p-1 font-mono focus:outline-none"
                >
                  <option value="">Seleccionar...</option>
                  <option value="Fibra de Carbono">Fibra Carbono</option>
                  <option value="Aluminio">Aluminio</option>
                  <option value="Plástico Modular">Plástico Modular</option>
                </select>
              </div>

              <div>
                <label className="text-[9px] text-slate-500 block">MÚSCULO (ACTUADOR)</label>
                <select
                  value={userActuador}
                  onChange={(e) => {
                    setUserActuador(e.target.value);
                    setEvaluationResult({ status: "idle", text: "" });
                  }}
                  className="w-full bg-slate-900 text-[10px] text-slate-300 border border-slate-800 rounded p-1 font-mono focus:outline-none"
                >
                  <option value="">Seleccionar...</option>
                  <option value="Servomotor Preciso">Servomotor Axis</option>
                  <option value="Motor DC continuo">Motor DC Ruedas</option>
                  <option value="Pistón de Fluidos">Presión Hidráulica</option>
                </select>
              </div>

              <div>
                <label className="text-[9px] text-slate-500 block">SENTIDO (SENSOR)</label>
                <select
                  value={userSensor}
                  onChange={(e) => {
                    setUserSensor(e.target.value);
                    setEvaluationResult({ status: "idle", text: "" });
                  }}
                  className="w-full bg-slate-900 text-[10px] text-slate-300 border border-slate-800 rounded p-1 font-mono focus:outline-none"
                >
                  <option value="">Seleccionar...</option>
                  <option value="Cámara inteligente con IA">Cámara con IA</option>
                  <option value="Ultrasonido ToF acústico">Sensor Sonar</option>
                  <option value="Sensor de Presión FSR">Presión Grip FSR</option>
                </select>
              </div>
            </div>

            {/* Test validation trigger */}
            <button
              onClick={handleAssembleAndTest}
              className="w-full py-1.5 bg-emerald-600 hover:bg-emerald-500 font-bold rounded text-xs text-white transition-all"
            >
              Probar Ensamblaje en Campo
            </button>

            {/* Output of telemetry */}
            {evaluationResult.status !== "idle" && (
              <div className={`p-2.5 rounded text-[10px] flex items-start gap-1.5 border leading-relaxed transition-all ${
                evaluationResult.status === "success"
                  ? "bg-emerald-950/70 text-emerald-300 border-emerald-800"
                  : "bg-red-955 bg-rose-950/60 text-rose-300 border-rose-900"
              }`}>
                {evaluationResult.status === "success" ? (
                  <CheckCircle className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                ) : (
                  <AlertCircle className="w-4 h-4 text-rose-450 text-rose-400 shrink-0 mt-0.5" />
                )}
                <span>{evaluationResult.text}</span>
              </div>
            )}
          </div>
        </div>
      </div>

      <div className="mt-3 text-[10px] text-slate-400 bg-slate-950/60 p-2.5 rounded border border-slate-800/80 flex items-start gap-1.5">
        <Award className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
        <span>
          <strong>Dato Histórico:</strong> La palabra <em>Robot</em> se originó de R.U.R en 1920 por Karel Čapek para catalogar trabajadores mecánicos sometidos que no cometen fatiga ni errores.
        </span>
      </div>
    </div>
  );
}

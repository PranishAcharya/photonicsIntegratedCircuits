import React, { useState } from "react";
import Slideshow from "../components/Slideshow";

export const title = "4. Getting Started With Ansys Lumerical FDTD";

/* ============================================================================
   SLIDE 1: Why FDTD? & First Benchmark — Gold Nanohole Array (PDF Page 1)
   ============================================================================ */
function Slide1IntroAndNanoholeBenchmark() {
  const [holeRadiusNm, setHoleRadiusNm] = useState(100); // Default 100 nm from Page 1
  const [periodNm, setPeriodNm] = useState(400); // Default 400 nm from Page 1

  // Extraordinary Optical Transmission (EOT) plasmonic peak wavelength ~ P * n_glass
  const peakWlNm = Math.round(periodNm * 1.38 + (holeRadiusNm - 100) * 0.6);
  const peakTrans = Math.min(0.85, Math.max(0.18, ((holeRadiusNm * 2) / periodNm) ** 1.6));

  // Build broadband 400-700 nm Transmission and Reflection curves
  const buildSpectrumPath = (isTransmission) => {
    const pts = [];
    for (let wl = 400; wl <= 700; wl += 6) {
      const x = 45 + ((wl - 400) / 300) * 370;
      const lorentz = Math.exp(-((wl - peakWlNm) ** 2) / (2 * 34 ** 2));
      const goldInterband = wl < 500 ? 0.15 : 0.05;
      const tVal = Math.min(0.92, goldInterband + peakTrans * lorentz);
      const rVal = Math.max(0.05, 0.92 - tVal - 0.12 * lorentz);
      const val = isTransmission ? tVal : rVal;
      const y = 145 - val * 115;
      pts.push(`${x.toFixed(1)},${y.toFixed(1)}`);
    }
    return "M " + pts.join(" L ");
  };

  return (
    <div>
      <div style={s.Tag}>⚡ CHAPTER 4.1 — WHY FDTD &amp; FIRST SIMULATION BENCHMARK</div>
      <h1 style={s.SlideHeading}>
        Getting Started with Ansys Lumerical FDTD: Gold Nanohole Array
      </h1>

      <div style={s.Grid2}>
        {/* Left: Theoretical Foundation from Page 1 */}
        <div style={s.Card}>
          <h3 style={s.CardTitle}>1. Why Simulate &amp; Why Choose FDTD?</h3>
          <ul style={s.List}>
            <li>
              <strong>Why Simulate?</strong> Faster and far cheaper than fabricating/prototyping a large number of physical designs, and essential to verify experimental results.
            </li>
            <li>
              <strong>Flexible:</strong> Simulates arbitrary 3D geometries without shape approximations.
            </li>
            <li>
              <strong>Accurate:</strong> Directly solves curl-coupled Maxwell&apos;s equations in time (<a href="https://ansys.synopsys.com/blog/what-is-fdtd" target="_blank" rel="noreferrer" style={s.Link}>Ansys: What is FDTD?</a>).
            </li>
            <li>
              <strong>Wavelength-Scale Ideal:</strong> Captures sub-wavelength diffraction, interference, and plasmonics where feature sizes are on the order of <code style={s.Code}>λ</code>.
            </li>
            <li>
              <strong>Broadband in a Single Run:</strong> Injecting a short time-domain pulse yields the entire broadband spectrum via Fourier Transform <code style={s.Code}>E(ω) = ℱ{"{E(t)}"}</code>!
            </li>
          </ul>

          <div style={{ ...s.FormulaBox, marginTop: "10px", marginBottom: 0 }}>
            <strong> Benchmark Specification:</strong>
            <br />• Structure: {holeRadiusNm} nm radius etched holes, {periodNm} nm period in 100 nm Gold film on Glass
            <br />• Source: Plane wave, normal incidence, 400–700 nm broadband
            <br />• Result: Reflection R(λ) &amp; Transmission T(λ) spectrum
          </div>
        </div>

        {/* Right: Interactive 3D Structure + Broadband R/T Spectrum */}
        <div style={s.SimBox}>
          <div style={{ display: "flex", justifyContent: "space-between", fontSize: "12px", marginBottom: "6px" }}>
            <span style={{ color: "#facc15", fontWeight: 700 }}>3D Periodic Gold Film on Glass + Broadband R/T</span>
            <span style={{ color: "#38bdf8", fontFamily: "monospace" }}>
              SPP Peak: {peakWlNm} nm
            </span>
          </div>

          <svg viewBox="0 0 440 175" style={{ width: "100%", height: "165px", background: "#050914", borderRadius: "8px" }}>
            {/* Left Side: 3D Sketch of Gold Film with Etched Holes on Glass Substrate */}
            <g>
              {/* Glass Substrate Block */}
              <polygon points="15,85 115,85 140,60 40,60" fill="#1e293b" stroke="#64748b" />
              <rect x="15" y="85" width="100" height="58" fill="#0f172a" stroke="#64748b" />
              <polygon points="115,85 140,60 140,118 115,143" fill="#1e293b" stroke="#64748b" />
              <text x="24" y="120" fill="#94a3b8" fontSize="10" fontWeight="bold">Glass Substrate</text>

              {/* 100nm Gold Film Layer on Top */}
              <polygon points="15,68 115,68 140,43 40,43" fill="#eab308" stroke="#fef08a" strokeWidth="1.2" />
              <rect x="15" y="68" width="100" height="17" fill="#ca8a04" stroke="#fef08a" />
              <text x="18" y="80" fill="#050914" fontSize="9" fontWeight="bold">100nm Gold Film</text>

              {/* Etched Periodic Holes in Gold Film */}
              {[
                [42, 61], [68, 61], [94, 61],
                [52, 50], [78, 50], [104, 50],
              ].map(([cx, cy], idx) => (
                <ellipse
                  key={idx}
                  cx={cx}
                  cy={cy}
                  rx={Math.max(4, holeRadiusNm / 14)}
                  ry={Math.max(2.5, holeRadiusNm / 24)}
                  fill="#0f172a"
                  stroke="#38bdf8"
                  strokeWidth="1"
                />
              ))}
              {/* Plane Wave Arrow */}
              <line x1="75" y1="10" x2="75" y2="38" stroke="#f87171" strokeWidth="2.5" />
              <text x="22" y="22" fill="#f87171" fontSize="9.5" fontWeight="bold">Plane Wave ↓</text>
            </g>

            {/* Right Side: 400–700 nm Broadband Spectrum Plot */}
            <line x1="165" y1="145" x2="420" y2="145" stroke="#475569" strokeWidth="1.5" />
            <line x1="165" y1="145" x2="165" y2="20" stroke="#475569" strokeWidth="1.5" />
            <text x="165" y="160" fill="#94a3b8" fontSize="9">400 nm</text>
            <text x="275" y="160" fill="#94a3b8" fontSize="9">550 nm</text>
            <text x="385" y="160" fill="#94a3b8" fontSize="9">700 nm</text>

            {/* Scale paths into right half of SVG (x from 165 to 420) */}
            <g transform="translate(132, 0) scale(0.68, 1)">
              <path d={buildSpectrumPath(false)} fill="none" stroke="#f87171" strokeWidth="2.5" />
              <path d={buildSpectrumPath(true)} fill="none" stroke="#34d399" strokeWidth="2.5" />
            </g>
            <text x="180" y="26" fill="#f87171" fontSize="9.5" fontWeight="bold">── Reflection R(λ)</text>
            <text x="295" y="26" fill="#34d399" fontSize="9.5" fontWeight="bold">── Transmission T(λ)</text>
          </svg>

          <div style={s.ControlsGrid}>
            <div>
              <label style={s.Label}>Etched Hole Radius: <strong>{holeRadiusNm} nm</strong></label>
              <input type="range" min="60" max="150" step="5" value={holeRadiusNm} onChange={(e) => setHoleRadiusNm(Number(e.target.value))} style={s.Slider} />
            </div>
            <div>
              <label style={s.Label}>Hole Array Period: <strong>{periodNm} nm</strong></label>
              <input type="range" min="320" max="500" step="10" value={periodNm} onChange={(e) => setPeriodNm(Number(e.target.value))} style={s.Slider} />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ============================================================================
   SLIDE 2: Step-by-Step Simulation Setup Workflow in Lumerical FDTD (Pages 1–3)
   ============================================================================ */
function Slide2SimulationSetupWorkflow() {
  const [activeStep, setActiveStep] = useState("monitors");
  const [meshAccuracy, setMeshAccuracy] = useState(3); // 1 to 8

  const workflowSteps = {
    materials: {
      title: "1. Materials & Material Explorer Fits",
      bullets: [
        "Add analytical material models or import measured experimental (n, k), permittivity ε(ω), resistivity, or surface conductivity data.",
        "Pre-Simulation Check: Always inspect the broadband multi-coefficient curve fit in Material Explorer (✔) so dispersive media don't diverge in time!",
      ],
    },
    structures: {
      title: "2. Structures & CAD Import (GDSII / STL)",
      bullets: [
        "Add standard geometric primitives (rectangles, cylinders, polygons, spheres) directly from the Structure menu.",
        "Import complex foundry mask layouts in GDSII format or 3D mechanical/optical geometries in STL format.",
      ],
    },
    region: {
      title: "3. FDTD Simulation Region & Mesh Override",
      bullets: [
        "Configure Geometry span, simulation time, background index, mesh accuracy, and Boundary Conditions (PML absorbing, Periodic, Bloch, or Symmetric).",
        "CRITICAL RULE: Any objects (or parts of objects) outside the orange FDTD simulation region are NOT included in the simulation!",
        "Add Mesh Override Regions to force a finer spatial grid (Δx, Δy, Δz) over small geometric features like thin slots or plasmonic gaps.",
      ],
    },
    sources: {
      title: "4. Optical Sources (Injecting Light)",
      bullets: [
        "Plane Wave & Gaussian Beam: Ideal for periodic metasurfaces, gratings, and lens focusing.",
        "Dipole Source: Point source simulating spontaneous emission in LEDs, OLEDs, and quantum dots.",
        "Total-Field Scattered-Field (TFSF): Separates the grid into an inner Total-Field box and an outer Scattered-Field region for nanoparticle scattering.",
        "Mode Source & Import Source: Injects a guided waveguide mode or a custom E/H field profile.",
      ],
    },
    monitors: {
      title: "5. Monitors (Recording Simulation Results)",
      bullets: [
        "Index Monitor: Verifies the spatial refractive index profile n(x,y,z) across the mesh before/during the run.",
        "Time Monitor & Movie Monitor: Records transient E(t) waveforms and exports MPEG animations of wave propagation.",
        "Frequency-Domain Power & Profile Monitors: Return steady-state CW transmission/reflection spectra and spatial field profiles.",
        "Mode Expansion Monitor & Ports: Computes the exact fraction of power coupled into a specific waveguide or fiber eigenmode.",
      ],
    },
    analysis: {
      title: "6. Analysis Groups & Pre-Simulation Checks",
      bullets: [
        "Analysis Groups are scripted containers grouping structures, sources, and monitors to return custom results:",
        "• Transmission Box: Computes net power flowing out of a closed 3D box of monitors.",
        "• Power Absorption Group: Calculates the 3D spatial power absorption profile P_abs(x,y,z).",
        "• Q-Analysis Group: Extracts the resonance Quality Factor (Q) of an optical cavity mode.",
      ],
    },
  };

  const ramMb = Math.round(45 * 1.65 ** meshAccuracy);
  const current = workflowSteps[activeStep];

  return (
    <div>
      <div style={s.Tag}>⚡ CHAPTER 4.2 — SETTING UP A SIMULATION FROM SCRATCH </div>
      <h2 style={s.SlideHeading}>
        The 6-Step Ansys Lumerical FDTD Setup &amp; Pre-Simulation Checklist
      </h2>

      <div style={s.TabRow}>
        {[
          { id: "materials", label: "1. Materials" },
          { id: "structures", label: "2. Structures (GDSII/STL)" },
          { id: "region", label: "3. FDTD Region & Mesh" },
          { id: "sources", label: "4. Sources (Plane/TFSF)" },
          { id: "monitors", label: "5. Monitors (Index/DFT/Mode)" },
          { id: "analysis", label: "6. Analysis Groups & Check" },
        ].map((t) => (
          <button
            key={t.id}
            onClick={() => setActiveStep(t.id)}
            style={{
              ...s.TabBtn,
              backgroundColor: activeStep === t.id ? "#2563eb" : "#0f172a",
              color: activeStep === t.id ? "#fff" : "#94a3b8",
            }}
          >
            {t.label}
          </button>
        ))}
      </div>

      <div style={s.Grid2}>
        {/* Left: Detailed Notes for Selected Step */}
        <div style={s.Card}>
          <h3 style={s.CardTitle}>{current.title}</h3>
          <ul style={s.List}>
            {current.bullets.map((b, i) => (
              <li key={i} style={{ marginBottom: "6px" }}>{b}</li>
            ))}
          </ul>
          <div style={{ ...s.FormulaBox, marginTop: "10px", marginBottom: 0 }}>
            Pre-Simulation Check (<a href="https://innovationspace.ansys.com/courses/courses/lumerical-fdtd-my-first-simulation/lessons/workflow-summary-lesson-5/" target="_blank" rel="noreferrer" style={s.Link}>Ansys Workflow</a>):
            <br />1. Verify Material Fits ✔ in Material Explorer
            <br />2. Check Simulation &amp; Memory Requirements (~{ramMb} MB at Mesh Level {meshAccuracy})
          </div>
        </div>

        {/* Right: Interactive Lumerical FDTD CAD Viewport Diagram */}
        <div style={s.SimBox}>
          <div style={{ display: "flex", justifyContent: "space-between", fontSize: "12px", marginBottom: "6px" }}>
            <span style={{ color: "#f97316", fontWeight: 700 }}>Lumerical CAD Viewport Hierarchy</span>
            <span style={{ color: "#34d399", fontFamily: "monospace" }}>Est. RAM: {ramMb} MB</span>
          </div>

          <svg viewBox="0 0 440 165" style={{ width: "100%", height: "155px", background: "#050914", borderRadius: "8px" }}>
            {/* Structure outside FDTD box warning */}
            <rect x="20" y="68" width="400" height="30" fill="#334155" opacity="0.4" />
            <text x="22" y="62" fill="#64748b" fontSize="9">Excluded outside FDTD box</text>

            {/* Orange FDTD Simulation Region Box */}
            <rect
              x="85"
              y="18"
              width="270"
              height="130"
              fill="rgba(249, 115, 22, 0.07)"
              stroke="#f97316"
              strokeWidth={activeStep === "region" ? 3 : 2}
            />
            <text x="92" y="32" fill="#f97316" fontSize="10" fontWeight="bold">
              FDTD Simulation Region (PML / Periodic Boundaries)
            </text>

            {/* Active Waveguide / Nanostructure inside FDTD region */}
            <rect x="85" y="68" width="270" height="30" fill="#0284c7" stroke="#38bdf8" strokeWidth="1.5" />

            {/* Mesh Override Region */}
            <rect
              x="185"
              y="55"
              width="70"
              height="56"
              fill="none"
              stroke="#facc15"
              strokeDasharray="3,2"
              strokeWidth="1.5"
            />
            <text x="175" y="50" fill="#facc15" fontSize="9" fontWeight="bold">Mesh Override (Fine)</text>

            {/* Optical Source Plane */}
            <line x1="120" y1="38" x2="120" y2="128" stroke="#ec4899" strokeWidth="3" />
            <line x1="120" y1="83" x2="150" y2="83" stroke="#ec4899" strokeWidth="2.5" />
            <text x="102" y="140" fill="#f472b6" fontSize="9.5" fontWeight="bold">Source ──►</text>

            {/* Frequency-Domain / Mode Expansion Monitor */}
            <line x1="315" y1="38" x2="315" y2="128" stroke="#22c55e" strokeWidth="3" />
            <text x="280" y="140" fill="#4ade80" fontSize="9.5" fontWeight="bold">DFT / Mode Monitor</text>
          </svg>

          <div style={{ marginTop: "8px" }}>
            <label style={s.Label}>
              Mesh Accuracy Setting (1 = Coarse, 8 = Ultra-Fine): <strong>Level {meshAccuracy}</strong> ({6 + meshAccuracy * 4} pts/λ)
            </label>
            <input
              type="range"
              min="1"
              max="8"
              value={meshAccuracy}
              onChange={(e) => setMeshAccuracy(Number(e.target.value))}
              style={s.Slider}
            />
          </div>
        </div>
      </div>
    </div>
  );
}

/* ============================================================================
   SLIDE 3: Integrated Optics (INTERCONNECT) & Bragg Waveguide Lithography (Pages 4, 5, 6)
   ============================================================================ */
function Slide3IntegratedOpticsAndBraggLitho() {
  const [viewMode, setViewMode] = useState("bragg"); // "bragg" | "interconnect"
  const [lithoSmoothing, setLithoSmoothing] = useState(85); // 0% = Original CAD Square, 100% = DUV Litho Smoothed

  // Build Bragg grating Transmission Spectrum (1500 to 1550 nm) matching Page 6 graph
  const buildBraggCurve = (type) => {
    // type: "design" (dashed blue), "litho" (solid red), "measured" (black noisy)
    const pts = [];
    for (let wl = 1500; wl <= 1550; wl += 0.8) {
      const x = 40 + ((wl - 1500) / 50) * 360;
      let db = -1.5;
      if (type === "design") {
        // Wide stopband from 1507 to 1530 nm down to -35 dB
        const superGauss = Math.exp(-(((wl - 1518.5) / 9.5) ** 6));
        db = -1.5 - 33.5 * superGauss;
      } else if (type === "litho") {
        // Interpolate with lithoSmoothing slider: shifts center to 1525.5 nm, narrows bandwidth
        const sFactor = lithoSmoothing / 100;
        const center = 1518.5 + sFactor * 7.0;
        const width = 9.5 - sFactor * 5.2;
        const depth = 33.5 + sFactor * 4.5;
        const dip = Math.exp(-(((wl - center) / width) ** 4));
        db = -1.5 - depth * dip;
      } else {
        // Experimental Measurement (black curve from Xu Wang et al. 2012)
        const dip = Math.exp(-(((wl - 1525.5) / 4.2) ** 4));
        const ripple = Math.sin(wl * 3.7) * 1.1;
        db = -2.2 - 11.5 * dip + ripple;
      }
      // Map dB (5 to -45 dB) to y (15 to 145)
      const y = 15 + ((5 - db) / 50) * 130;
      pts.push(`${x.toFixed(1)},${y.toFixed(1)}`);
    }
    return "M " + pts.join(" L ");
  };

  return (
    <div>
      <div style={s.Tag}>⚡ CHAPTER 4.3 — INTEGRATED OPTICS &amp; BRAGG WAVEGUIDE LITHOGRAPHY</div>
      <h2 style={s.SlideHeading}>
        Component S-Parameter Export &amp; Bragg Grating Lithography Simulation
      </h2>

      <div style={s.TabRow}>
        <button
          onClick={() => setViewMode("bragg")}
          style={{
            ...s.TabBtn,
            backgroundColor: viewMode === "bragg" ? "#2563eb" : "#0f172a",
            color: viewMode === "bragg" ? "#fff" : "#94a3b8",
          }}
        >
          1. Bragg Waveguide &amp; DUV Lithography Smoothing 
        </button>
        <button
          onClick={() => setViewMode("interconnect")}
          style={{
            ...s.TabBtn,
            backgroundColor: viewMode === "interconnect" ? "#2563eb" : "#0f172a",
            color: viewMode === "interconnect" ? "#fff" : "#94a3b8",
          }}
        >
          2. Integrated Optics: 3D FDTD → INTERCONNECT Circuit Flow
        </button>
      </div>

      {viewMode === "bragg" ? (
        <div style={s.Grid2}>
          <div style={s.Card}>
            <h3 style={s.CardTitle}>Bragg Waveguide Filter &amp; Lithography Corner Smoothing</h3>
            <p style={s.BodyText}>
              A silicon waveguide with <strong>40 nm periodic sidewall corrugations</strong> acts as a wavelength-selective Bragg reflector/filter (<code style={s.Code}>λ_B = 2 n_eff Λ</code>).
            </p>
            <ul style={s.List}>
              <li>
                <strong>Unit-Cell vs. Full 3D FDTD:</strong> Periodic boundaries on a single unit cell characterize stop-band bandwidth, while full 3D FDTD extracts transmission spectra.
              </li>
              <li>
                <strong>Accounting for DUV Lithography Smoothing:</strong> Deep-UV lithography rounds sharp rectangular teeth into softer sinusoidal ripples (or you can import an SEM image of the fabricated waveguide).
              </li>
              <li>
                <strong>Experimental Validation (<a href="https://www.researchgate.net/publication/261400718_Lithography_simulation_for_the_fabrication_of_silicon_photonic_devices_with_deep-ultraviolet_lithography" target="_blank" rel="noreferrer" style={s.Link}>Xu Wang et al., IEEE GFP 2012</a>):</strong> As seen on the right, accounting for lithographic smoothing shifts and narrows the simulated stop-band (red) to match the measured wafer data (black)!
              </li>
            </ul>

            <div style={{ marginTop: "10px" }}>
              <label style={s.Label}>
                Lithography Corrugation Smoothing: <strong>{lithoSmoothing}%</strong> (0% = Ideal Square CAD, 100% = DUV Litho Simulated)
              </label>
              <input
                type="range"
                min="0"
                max="100"
                value={lithoSmoothing}
                onChange={(e) => setLithoSmoothing(Number(e.target.value))}
                style={s.Slider}
              />
            </div>
          </div>

          {/* Right: Visual Recreation of Page 6 Figure (Original vs Litho + Spectrum Graph) */}
          <div style={s.SimBox}>
            <svg viewBox="0 0 430 195" style={{ width: "100%", height: "185px", background: "#050914", borderRadius: "8px" }}>
              {/* Top-Left: Original vs Litho Simulated Corrugation Geometry */}
              <text x="12" y="20" fill="#60a5fa" fontSize="10" fontWeight="bold">Original CAD (40nm teeth):</text>
              <polyline
                points="12,38 25,38 25,26 40,26 40,38 55,38 55,26 70,26 70,38 85,38 85,26 100,26 100,38 115,38"
                fill="none"
                stroke="#3b82f6"
                strokeWidth="2"
              />
              <polyline
                points="12,56 25,56 25,68 40,68 40,56 55,56 55,68 70,68 70,56 85,56 85,68 100,68 100,56 115,56"
                fill="none"
                stroke="#3b82f6"
                strokeWidth="2"
              />

              <text x="12" y="92" fill="#f472b6" fontSize="10" fontWeight="bold">Litho Simulated ({lithoSmoothing}%):</text>
              <path
                d={`M 12,108 Q 20,${108 - (12 - lithoSmoothing * 0.06)} 28,108 T 44,108 T 60,108 T 76,108 T 92,108 T 108,108`}
                fill="none"
                stroke="#f472b6"
                strokeWidth="2.2"
              />
              <path
                d={`M 12,130 Q 20,${130 + (12 - lithoSmoothing * 0.06)} 28,130 T 44,130 T 60,130 T 76,130 T 92,130 T 108,130`}
                fill="none"
                stroke="#f472b6"
                strokeWidth="2.2"
              />

              {/* Right Panel: Transmission (dB) vs Wavelength (1500-1550 nm) Graph */}
              <g transform="translate(115, 5) scale(0.72, 1)">
                <rect x="35" y="12" width="370" height="138" fill="#0b1329" stroke="#334155" />
                {/* Dashed Blue: Original Design */}
                <path d={buildBraggCurve("design")} fill="none" stroke="#3b82f6" strokeWidth="2.2" strokeDasharray="5,4" />
                {/* Solid Red: Post-Litho Simulation */}
                <path d={buildBraggCurve("litho")} fill="none" stroke="#ef4444" strokeWidth="2.5" />
                {/* Solid White/Green: Experimental Measurement */}
                <path d={buildBraggCurve("measured")} fill="none" stroke="#e2e8f0" strokeWidth="1.8" />

                <text x="45" y="165" fill="#94a3b8" fontSize="12">1500 nm</text>
                <text x="195" y="165" fill="#94a3b8" fontSize="12">1525 nm</text>
                <text x="355" y="165" fill="#94a3b8" fontSize="12">1550 nm</text>
              </g>

              {/* Legend */}
              <text x="12" y="162" fill="#3b82f6" fontSize="9.5" fontWeight="bold">--- Design (Ideal Square)</text>
              <text x="12" y="176" fill="#ef4444" fontSize="9.5" fontWeight="bold">─── Post-Litho Simulation</text>
              <text x="12" y="190" fill="#e2e8f0" fontSize="9.5" fontWeight="bold">─── Measurement (Wafer)</text>
            </svg>
          </div>
        </div>
      ) : (
        <div style={s.Grid2}>
          <div style={s.Card}>
            <h3 style={s.CardTitle}>Component-to-Circuit Workflow: FDTD → INTERCONNECT </h3>
            <p style={s.BodyText}>
              Individual 3D photonic components are too large to simulate an entire transceiver chip inside a single 3D FDTD mesh. Instead, Lumerical divides the workflow into two stages:
            </p>
            <ul style={s.List}>
              <li>
                <strong>Stage 1 (3D FDTD Component Characterization):</strong> Simulate individual building blocks—such as a <strong>Ring Resonator</strong>, <strong>Grating Coupler</strong>, or <strong>Photodetector</strong>—to extract broadband multi-port <strong>S-parameters</strong>.
              </li>
              <li>
                <strong>Stage 2 (Lumerical INTERCONNECT System Schematic):</strong> Export the S-parameter compact models into INTERCONNECT to simulate the full multi-channel WDM transceiver circuit with eye diagrams and bit-error rates!
              </li>
            </ul>
          </div>

          {/* Visual Recreation of Page 5 Figure */}
          <div style={s.SimBox}>
            <svg viewBox="0 0 440 180" style={{ width: "100%", height: "170px", background: "#050914", borderRadius: "8px" }}>
              {/* Top-Left 3D FDTD Add-Drop Ring Resonator Inset */}
              <rect x="15" y="12" width="135" height="65" fill="#1e293b" stroke="#f59e0b" strokeWidth="1.5" rx="4" />
              <line x1="25" y1="28" x2="140" y2="28" stroke="#38bdf8" strokeWidth="2.5" />
              <circle cx="82" cy="44" r="13" fill="none" stroke="#facc15" strokeWidth="2.5" />
              <line x1="25" y1="60" x2="140" y2="60" stroke="#38bdf8" strokeWidth="2.5" />
              <text x="22" y="72" fill="#fde047" fontSize="8.5">3D FDTD Ring S-Params</text>

              {/* Top-Right 3D FDTD Photodetector / Modulator Inset */}
              <rect x="275" y="12" width="145" height="65" fill="#1e293b" stroke="#f59e0b" strokeWidth="1.5" rx="4" />
              <rect x="305" y="26" width="85" height="32" fill="#dc2626" stroke="#facc15" strokeWidth="1.5" />
              <text x="285" y="72" fill="#fde047" fontSize="8.5">3D FDTD Detector / Modulator</text>

              {/* Bottom-Left Grating Coupler E-field Heatmap Inset */}
              <rect x="15" y="95" width="95" height="72" fill="#1e3a8a" stroke="#f59e0b" strokeWidth="1.5" rx="4" />
              <circle cx="62" cy="130" r="22" fill="rgba(239, 68, 68, 0.75)" />
              <text x="20" y="162" fill="#fde08a" fontSize="8">Grating Mode E-Field</text>

              {/* Bottom-Right INTERCONNECT Schematic Block Diagram */}
              <rect x="125" y="95" width="300" height="72" fill="#0f172a" stroke="#ef4444" strokeWidth="2" rx="4" />
              <text x="135" y="110" fill="#f87171" fontSize="9.5" fontWeight="bold">
                Lumerical INTERCONNECT System Circuit Schematic
              </text>
              {[145, 205, 265, 325, 380].map((x, idx) => (
                <g key={x}>
                  <rect x={x} y="122" width="34" height="28" fill="#1e293b" stroke="#38bdf8" rx="3" />
                  {idx < 4 && <line x1={x + 34} y1="136" x2={x + 60} y2="136" stroke="#34d399" strokeWidth="2" />}
                </g>
              ))}
              {/* Orange callout lines linking 3D FDTD models to circuit blocks */}
              <line x1="150" y1="55" x2="220" y2="122" stroke="#f59e0b" strokeWidth="1.5" strokeDasharray="3,2" />
              <line x1="340" y1="77" x2="340" y2="122" stroke="#f59e0b" strokeWidth="1.5" strokeDasharray="3,2" />
              <line x1="110" y1="135" x2="145" y2="135" stroke="#f59e0b" strokeWidth="1.5" strokeDasharray="3,2" />
            </svg>
          </div>
        </div>
      )}
    </div>
  );
}

/* ============================================================================
   SLIDE 4: Application 3 — CMOS Image Sensor Pixel Array (Pages 4 & 7)
   ============================================================================ */
function Slide4CMOSImageSensor() {
  const [incAngleDeg, setIncAngleDeg] = useState(0); // -25 to +25 deg
  const [lensShiftNm, setLensShiftNm] = useState(0); // -300 to +300 nm chief ray compensation

  // Effective beam lateral offset at Si photodiode surface
  const beamShiftPx = incAngleDeg * 1.4 - lensShiftNm * 0.09;
  const greenEfficiency = Math.max(0.05, 0.24 * Math.exp(-(beamShiftPx ** 2) / (2 * 14 ** 2))).toFixed(3);
  const crosstalkPct = Math.min(45, Math.round(Math.abs(beamShiftPx) * 1.2));

  return (
    <div>
      <div style={s.Tag}>⚡ CHAPTER 4.4 — APPLICATION: CMOS IMAGE SENSOR</div>
      <h2 style={s.SlideHeading}>
        3D Pixel Stack, |E|² Focusing Profile, Crosstalk &amp; Microlens Optimization
      </h2>

      <div style={s.Grid2}>
        {/* Left: Theoretical Notes from Page 4 */}
        <div style={s.Card}>
          <h3 style={s.CardTitle}>CMOS Image Sensor Optical Characterization</h3>
          <ul style={s.List}>
            <li>
              <strong>Micron-Scale Multi-Component Pixel:</strong> Each pixel integrates a top{" "}
              <strong>Microlens</strong>, <strong>RGB Color Filter</strong>,{" "}
              <strong>Metal Vias</strong> (dielectric stack), and a{" "}
              <strong>Silicon Photodiode Substrate</strong> (<a href="https://optics.ansys.com/hc/en-us/articles/360042358574-CMOS-image-sensor-Angular-response-3D" target="_blank" rel="noreferrer" style={s.Link}>Ansys Optics: 3D CMOS Sensor</a>).
            </li>
            <li>
              <strong>Dispersive Broadband Fits:</strong> Silicon and color filter resins are strongly dispersive across visible wavelengths (400–700 nm), requiring accurate material fits.
            </li>
            <li>
              <strong>Key FDTD Outputs :</strong>
              <br />1. <em>|E|² Cross-Section:</em> Visualizes focusing through Green/Blue pixels.
              <br />2. <em>Si Surface P_z &amp; Point Spread Function (PSF):</em> Quantifies spatial <strong>crosstalk</strong> (light incident on one pixel leaking into neighboring pixels).
              <br />3. <em>Angular Optical Efficiency:</em> Optimizes microlens radius of curvature and lateral position for oblique chief rays!
            </li>
          </ul>
        </div>

        {/* Right: Interactive Recreation of All 4 Panels from Page 7 */}
        <div style={s.SimBox}>
          <div style={{ display: "flex", justifyContent: "space-between", fontSize: "12px", marginBottom: "6px" }}>
            <span style={{ color: "#34d399", fontWeight: 700 }}>
              Optical Efficiency: {greenEfficiency}
            </span>
            <span style={{ color: crosstalkPct > 15 ? "#f87171" : "#38bdf8", fontFamily: "monospace" }}>
              Neighbor Pixel Crosstalk: {crosstalkPct}%
            </span>
          </div>

          <svg viewBox="0 0 450 165" style={{ width: "100%", height: "155px", background: "#050914", borderRadius: "8px" }}>
            {/* Panel 1 (Left): 2-Pixel Cross-Section with Microlenses, Green/Blue Filters, Metal Vias, Si */}
            <text x="15" y="16" fill="#94a3b8" fontSize="9.5" fontWeight="bold">1. Pixel Stack &amp; |E|² Focus</text>
            {/* Microlenses (shifted by lensShiftNm) */}
            <path
              d={`M ${25 + lensShiftNm * 0.03},42 Q ${65 + lensShiftNm * 0.03},16 ${105 + lensShiftNm * 0.03},42 Z`}
              fill="rgba(226, 232, 240, 0.8)"
            />
            <path
              d={`M ${105 + lensShiftNm * 0.03},42 Q ${145 + lensShiftNm * 0.03},16 ${185 + lensShiftNm * 0.03},42 Z`}
              fill="rgba(226, 232, 240, 0.8)"
            />
            {/* Green & Blue Color Filters */}
            <rect x="25" y="42" width="80" height="22" fill="#22c55e" opacity="0.75" />
            <text x="48" y="56" fill="#050914" fontSize="9" fontWeight="bold">Green</text>
            <rect x="105" y="42" width="80" height="22" fill="#3b82f6" opacity="0.75" />
            <text x="132" y="56" fill="#ffffff" fontSize="9" fontWeight="bold">Blue</text>

            {/* Dielectric Oxide + Metal Vias */}
            <rect x="25" y="64" width="160" height="52" fill="#1e3a8a" opacity="0.45" />
            {[72, 86, 100].map((y) => (
              <g key={y} fill="#94a3b8">
                <rect x="22" y={y} width="12" height="5" />
                <rect x="99" y={y} width="12" height="5" />
                <rect x="176" y={y} width="12" height="5" />
              </g>
            ))}

            {/* Focused |E|^2 Beam Cone inside Green Pixel */}
            <polygon
              points={`35,42 95,42 ${72 + beamShiftPx},116 ${58 + beamShiftPx},116`}
              fill="rgba(250, 204, 21, 0.55)"
            />

            {/* Silicon Substrate */}
            <rect x="25" y="116" width="160" height="35" fill="#7f1d1d" />
            <text x="58" y="137" fill="#fecaca" fontSize="10" fontWeight="bold">Si Substrate</text>

            {/* Panel 2 (Center): Si Surface Pz 2D Crosstalk Heatmap */}
            <text x="205" y="16" fill="#94a3b8" fontSize="9.5" fontWeight="bold">2. Si Surface P_z</text>
            <rect x="205" y="24" width="105" height="126" fill="#1e1b4b" stroke="#334155" />
            {/* Target Pixel Spot */}
            <circle cx={245 + beamShiftPx * 0.6} cy="72" r="11" fill="#ef4444" stroke="#facc15" strokeWidth="2" />
            {/* Neighbor Pixel Crosstalk Spot */}
            <circle cx="275" cy="105" r={4 + crosstalkPct * 0.15} fill="#facc15" opacity={0.3 + crosstalkPct * 0.015} />

            {/* Panel 3 (Right): Optical Efficiency vs kx/k0 Bell Curve */}
            <text x="325" y="16" fill="#94a3b8" fontSize="9.5" fontWeight="bold">3. Efficiency vs. Angle</text>
            <line x1="330" y1="145" x2="435" y2="145" stroke="#64748b" />
            <line x1="330" y1="145" x2="330" y2="25" stroke="#64748b" />
            <path d="M 332,144 Q 360,140 372,85 Q 382,28 392,85 Q 405,140 433,144" fill="none" stroke="#cbd5e1" strokeWidth="2" />
            <circle cx={382 + incAngleDeg * 1.4} cy={145 - greenEfficiency * 460} r="4.5" fill="#34d399" />
            <text x="365" y="158" fill="#94a3b8" fontSize="9">k_x / k₀</text>
          </svg>

          <div style={s.ControlsGrid}>
            <div>
              <label style={s.Label}>Incident Light Angle (θ): <strong>{incAngleDeg}°</strong></label>
              <input type="range" min="-25" max="25" step="1" value={incAngleDeg} onChange={(e) => setIncAngleDeg(Number(e.target.value))} style={s.Slider} />
            </div>
            <div>
              <label style={s.Label}>Microlens Position Shift: <strong>{lensShiftNm} nm</strong> (Re-center beam!)</label>
              <input type="range" min="-300" max="300" step="20" value={lensShiftNm} onChange={(e) => setLensShiftNm(Number(e.target.value))} style={s.Slider} />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ============================================================================
   SLIDE 5: Application 4 — OLED Light Extraction & Far-Field Patterns (Pages 4, 8, 9)
   ============================================================================ */
function Slide5OLEDExtraction() {
  const [patterned, setPatterned] = useState(true); // Micro-patterned Photonic Crystal vs Planar
  const [selectedWl, setSelectedWl] = useState(551); // 400 nm, 551 nm, 700 nm from Page 8

  return (
    <div>
      <div style={s.Tag}>⚡ CHAPTER 4.5 — APPLICATION: OLED DISPLAY EXTRACTION</div>
      <h2 style={s.SlideHeading}>
        OLED Multi-Layer Spontaneous Emission, Micro-Patterning &amp; Far-Field Plots
      </h2>

      <div style={s.Grid2}>
        {/* Left: Theoretical Description from Pages 4 & 9 */}
        <div style={s.Card}>
          <h3 style={s.CardTitle}>OLED Thin-Film Physics &amp; Photonic Crystal Patterning</h3>
          <ul style={s.List}>
            <li>
              <strong>Multi-Layer Thin-Film Stack:</strong> OLED displays (used in smartphone and TV screens) generate light via spontaneous emission (<code style={s.Code}>E₂ → E₁ + hν</code>) in an organic active layer sandwiched between a reflective cathode and anode.
            </li>
            <li>
              <strong>Waveguide Trapping Bottleneck:</strong> In a flat unpatterned OLED, ~80% of emitted photons are trapped by Total Internal Reflection at the glass/ITO interfaces due to high refractive index contrast.
            </li>
            <li>
              <strong>Photonic Crystal Micro-Patterning:</strong> Etching a periodic photonic crystal lattice into the interface scatters trapped waveguided modes into the forward escape cone—boosting <strong>Extraction Efficiency up to 2.8×</strong> and shaping the <strong>far-field angular emission pattern</strong> (400 nm, 551 nm, 700 nm).
            </li>
          </ul>

          <div style={{ display: "flex", gap: "8px", marginTop: "10px" }}>
            <button
              onClick={() => setPatterned(!patterned)}
              style={{
                ...s.ModeToggleBtn,
                backgroundColor: patterned ? "#059669" : "#475569",
              }}
            >
              {patterned ? "✓ Photonic Crystal Patterning ON (2.8× Peak Extraction)" : "Planar OLED (Unpatterned Baseline = 1.0×)"}
            </button>
          </div>
        </div>

        {/* Right: Recreation of Page 8 Figure (Stack + Extraction Curve + 3 Polar Plots) */}
        <div style={s.SimBox}>
          <svg viewBox="0 0 450 185" style={{ width: "100%", height: "175px", background: "#050914", borderRadius: "8px" }}>
            {/* Top-Left: OLED Stack + Dipole Wave + Micro-Patterning */}
            <rect x="15" y="15" width="195" height="75" fill="#0f172a" stroke="#334155" rx="4" />
            <rect x="25" y="22" width="175" height="14" fill="#cbd5e1" />
            {patterned &&
              [40, 65, 90, 115, 140, 165].map((x) => (
                <rect key={x} x={x} y="32" width="12" height="8" fill="#facc15" />
              ))}
            <rect x="25" y="40" width="175" height="22" fill="#dc2626" />
            <rect x="25" y="62" width="175" height="20" fill="#1d4ed8" />
            {/* Dipole concentric wave rings */}
            <circle cx="112" cy="51" r="8" fill="none" stroke="#fde047" strokeWidth="1.5" />
            <circle cx="112" cy="51" r="16" fill="none" stroke="#fde047" strokeWidth="1.2" opacity="0.7" />
            <circle cx="112" cy="51" r="24" fill="none" stroke="#fde047" strokeWidth="1" opacity="0.4" />
            <text x="30" y="54" fill="#ffffff" fontSize="8.5" fontWeight="bold">Active Dipole (hν)</text>

            {/* Top-Right: Extraction Efficiency Enhancement vs Wavelength (0.40–0.65 μm) */}
            <rect x="225" y="15" width="210" height="75" fill="#0b1329" stroke="#334155" rx="4" />
            <text x="235" y="27" fill="#38bdf8" fontSize="9" fontWeight="bold">Extraction Efficiency Enhancement</text>
            {patterned ? (
              <path
                d="M 235,82 L 265,68 L 280,82 L 325,78 L 338,26 L 348,80 L 380,68 L 388,42 L 398,76 L 425,78"
                fill="none"
                stroke="#38bdf8"
                strokeWidth="2"
              />
            ) : (
              <line x1="235" y1="80" x2="425" y2="80" stroke="#64748b" strokeWidth="2" strokeDasharray="4,3" />
            )}
            <text x="315" y="88" fill="#94a3b8" fontSize="8">Wavelength (0.40 – 0.65 μm)</text>

            {/* Bottom Row: 3 Far-Field Polar Plots (400nm, 551nm, 700nm) from Page 8 */}
            {[
              { wl: 400, cx: 85, innerColor: "#facc15", outerColor: "#dc2626", ringR: patterned ? 16 : 26 },
              { wl: 551, cx: 225, innerColor: "#7f1d1d", outerColor: "#22c55e", ringR: patterned ? 22 : 28 },
              { wl: 700, cx: 365, innerColor: "#facc15", outerColor: "#ef4444", ringR: patterned ? 12 : 24 },
            ].map((p) => (
              <g
                key={p.wl}
                onClick={() => setSelectedWl(p.wl)}
                style={{ cursor: "pointer" }}
              >
                <text x={p.cx - 18} y="106" fill={selectedWl === p.wl ? "#facc15" : "#cbd5e1"} fontSize="9.5" fontWeight="bold">
                  {p.wl} nm
                </text>
                <circle cx={p.cx} cy="144" r="34" fill={p.outerColor} opacity="0.75" stroke="#e2e8f0" strokeWidth="1" />
                <circle cx={p.cx} cy="144" r={p.ringR} fill={p.innerColor} opacity="0.9" />
                <line x1={p.cx - 34} y1="144" x2={p.cx + 34} y2="144" stroke="#050914" strokeWidth="0.7" />
                <line x1={p.cx} y1="110" x2={p.cx} y2="178" stroke="#050914" strokeWidth="0.7" />
              </g>
            ))}
          </svg>
        </div>
      </div>
    </div>
  );
}

/* ============================================================================
   SLIDE 6: Application 5 & 6 — Graphene Switch & Bullseye Aperture (Pages 9, 10, 11)
   ============================================================================ */
function Slide6GrapheneAndBullseye() {
  const [subTopic, setSubTopic] = useState("graphene"); // "graphene" | "bullseye"
  const [grapheneOn, setGrapheneOn] = useState(true); // V_on vs V_off
  const [bullseyeGrooves, setBullseyeGrooves] = useState(true);

  return (
    <div>
      <div style={s.Tag}>⚡ CHAPTER 4.6 — GRAPHENE SWITCH &amp; PLASMONIC BULLSEYE APERTURE</div>
      <h2 style={s.SlideHeading}>
        2D Conductive Graphene Waveguide Switch &amp; Bullseye Plasmonic Lens
      </h2>

      <div style={s.TabRow}>
        <button
          onClick={() => setSubTopic("graphene")}
          style={{
            ...s.TabBtn,
            backgroundColor: subTopic === "graphene" ? "#2563eb" : "#0f172a",
            color: subTopic === "graphene" ? "#fff" : "#94a3b8",
          }}
        >
          1. Graphene Electro-Optic Switch
        </button>
        <button
          onClick={() => setSubTopic("bullseye")}
          style={{
            ...s.TabBtn,
            backgroundColor: subTopic === "bullseye" ? "#2563eb" : "#0f172a",
            color: subTopic === "bullseye" ? "#fff" : "#94a3b8",
          }}
        >
          2. Plasmonic Bullseye Aperture
        </button>
      </div>

      {subTopic === "graphene" ? (
        <div style={s.Grid2}>
          <div style={s.Card}>
            <h3 style={s.CardTitle}>Graphene Surface-Conductivity Waveguide Switch</h3>
            <ul style={s.List}>
              <li>
                <strong>2D Conductive Film Model:</strong> Lumerical FDTD models atomically thin graphene using a 2D surface conductivity tensor <code style={s.Code}>σ(ω, μ_c, Γ, T)</code> (<a href="https://optics.ansys.com/hc/en-us/articles/360042244874-Graphene-surface-conductivity-material-model" target="_blank" rel="noreferrer" style={s.Link}>Ansys Graphene Model</a>).
              </li>
              <li>
                <strong>Device Geometry:</strong> A <strong>150 nm wide graphene strip</strong> rests on a dielectric substrate (<code style={s.Code}>n = 2</code>). A bias voltage is applied across a <strong>50 nm control segment</strong> to tune its chemical potential <code style={s.Code}>μ_c</code>.
              </li>
              <li>
                <strong>ON vs. OFF Field Profiles:</strong> In the <strong>ON state (<code style={s.Code}>V_on</code>)</strong>, the surface plasmon wave <code style={s.Code}>Re(E_z)</code> propagates cleanly across the entire strip. In the <strong>OFF state (<code style={s.Code}>V_off</code>)</strong>, the 50 nm barrier blocks propagation!
              </li>
            </ul>
            <button
              onClick={() => setGrapheneOn(!grapheneOn)}
              style={{
                ...s.ModeToggleBtn,
                backgroundColor: grapheneOn ? "#059669" : "#dc2626",
                marginTop: "8px",
              }}
            >
              {grapheneOn ? "Switch State: ON (V_on Applied — Wave Transmits)" : "Switch State: OFF (V_off Segment Active — Wave Blocked)"}
            </button>
          </div>

          {/* Visual Recreation of Page 10 Figure */}
          <div style={s.SimBox}>
            <svg viewBox="0 0 440 175" style={{ width: "100%", height: "165px", background: "#050914", borderRadius: "8px" }}>
              {/* Left: 3D Substrate (n=2) with 150nm Graphene Strip & 50nm Gated Segment */}
              <polygon points="15,115 145,115 185,65 55,65" fill="#38bdf8" opacity="0.8" />
              <rect x="15" y="115" width="130" height="32" fill="#0284c7" />
              <polygon points="145,115 185,65 185,97 145,147" fill="#0369a1" />
              <text x="20" y="135" fill="#ffffff" fontSize="9.5" fontWeight="bold">Substrate (n = 2)</text>

              {/* 150 nm Graphene Strip */}
              <polygon points="58,115 102,115 142,65 98,65" fill="#1e293b" />
              {/* 50 nm Gated Segment */}
              <polygon
                points="74,95 118,95 126,85 82,85"
                fill={grapheneOn ? "#1e293b" : "#991b1b"}
                stroke="#facc15"
                strokeWidth="1"
              />
              <text x="15" y="88" fill="#facc15" fontSize="9" fontWeight="bold">50 nm Gate ({grapheneOn ? "V_on" : "V_off"})</text>
              <text x="85" y="55" fill="#cbd5e1" fontSize="9.5">150 nm Strip</text>

              {/* Right: Re(Ez) Field Map (Top = ON, Bottom = OFF from Page 10) */}
              <rect x="210" y="20" width="210" height="135" fill="#4ade80" opacity="0.25" stroke="#475569" />
              <text x="295" y="15" fill="#e2e8f0" fontSize="10" fontWeight="bold">
                Re(E_z) Plasmonic Field ({grapheneOn ? "ON State" : "OFF State"})
              </text>

              {/* Dashed Gate Region Lines at x = -20 to +30 nm */}
              <line x1="300" y1="20" x2="300" y2="155" stroke="#050914" strokeDasharray="3,3" />
              <line x1="335" y1="20" x2="335" y2="155" stroke="#050914" strokeDasharray="3,3" />

              {/* Plasmonic Wavefronts along Strip */}
              {(grapheneOn ? [225, 255, 285, 315, 345, 375, 405] : [225, 255, 285]).map((x, idx) => (
                <g key={x}>
                  <rect
                    x={x}
                    y="38"
                    width="14"
                    height="98"
                    fill={idx % 2 === 0 ? "#ef4444" : "#1d4ed8"}
                    opacity="0.85"
                    rx="4"
                  />
                </g>
              ))}
              {!grapheneOn && (
                <text x="342" y="92" fill="#facc15" fontSize="10" fontWeight="bold">
                  Blocked by V_off!
                </text>
              )}
            </svg>
          </div>
        </div>
      ) : (
        <div style={s.Grid2}>
          <div style={s.Card}>
            <h3 style={s.CardTitle}>Plasmonic Bullseye Aperture in Silver Film </h3>
            <p style={s.BodyText}>
              A thin silver (<code style={s.Code}>Ag</code>) film is etched with concentric circular grooves surrounding a sub-wavelength central hole (<a href="https://optics.ansys.com/hc/en-us/articles/360042160493-Bull-s-eye-aperture" target="_blank" rel="noreferrer" style={s.Link}>Ansys Bull&apos;s Eye Aperture</a>):
            </p>
            <ul style={s.List}>
              <li>
                <strong>Surface Plasmon Polariton (SPP) Resonant Funneling:</strong> The circular grating couples incident light into radially converging SPPs that constructively enhance transmission through the central sub-wavelength hole.
              </li>
              <li>
                <strong>Directional Beaming:</strong> Output diffraction from the concentric rings collimates the transmitted beam into a tight narrow-angle lobe across collection angles (0°–20°).
              </li>
            </ul>
            <button
              onClick={() => setBullseyeGrooves(!bullseyeGrooves)}
              style={{
                ...s.ModeToggleBtn,
                backgroundColor: bullseyeGrooves ? "#059669" : "#475569",
                marginTop: "8px",
              }}
            >
              {bullseyeGrooves ? "✓ Concentric Bullseye Grooves Etched (Narrow-Angle Peak at 670 nm)" : "Bare Hole Without Grooves (Broad, Weak Transmission)"}
            </button>
          </div>

          {/* Visual Recreation of Page 11 Figure */}
          <div style={s.SimBox}>
            <svg viewBox="0 0 440 175" style={{ width: "100%", height: "165px", background: "#050914", borderRadius: "8px" }}>
              {/* Left: 3D Bullseye Concentric Rings inside FDTD Orange Box */}
              <rect x="18" y="18" width="165" height="135" fill="#1e293b" stroke="#f97316" strokeWidth="1.5" rx="4" />
              {bullseyeGrooves &&
                [62, 48, 34, 20].map((r) => (
                  <circle key={r} cx="100" cy="85" r={r} fill="none" stroke="#94a3b8" strokeWidth="2.5" />
                ))}
              <circle cx="100" cy="85" r="7" fill="#ef4444" stroke="#facc15" strokeWidth="1.5" />
              <text x="26" y="145" fill="#fde047" fontSize="9">Concentric Ag Bullseye</text>

              {/* Right: Transmission vs Wavelength (0.4 to 1.0 μm) at Collection Angles 0°–20° */}
              <rect x="200" y="18" width="225" height="135" fill="#0b1329" stroke="#334155" rx="4" />
              <text x="210" y="32" fill="#38bdf8" fontSize="9.5" fontWeight="bold">
                Transmission at Collection Angles (0°–20°)
              </text>
              {[1.0, 0.85, 0.7, 0.55].map((scale, i) => (
                <path
                  key={i}
                  d={
                    bullseyeGrooves
                      ? `M 210,142 L 285,140 Q 312,${142 - 95 * scale} 335,140 L 415,142`
                      : `M 210,142 Q 260,${142 - 65 * scale} 305,${142 - 80 * scale} Q 355,${142 - 45 * scale} 415,142`
                  }
                  fill="none"
                  stroke={["#ef4444", "#22c55e", "#38bdf8", "#facc15"][i]}
                  strokeWidth="1.8"
                />
              ))}
              <text x="265" y="164" fill="#94a3b8" fontSize="9">Wavelength (0.4 – 1.0 μm)</text>
            </svg>
          </div>
        </div>
      )}
    </div>
  );
}

/* ============================================================================
   SLIDE 7: Application 7 & 8 — Optical Metrology & Microbolometer (Pages 9, 12, 13, 14)
   ============================================================================ */
function Slide7MetrologyAndMicrobolometer() {
  const [appMode, setAppMode] = useState("microbolometer"); // "metrology" | "microbolometer"
  const [discRadiusNm, setDiscRadiusNm] = useState(280); // 110 to 440 nm from Page 14

  // Resonant absorption wavelength in Mid-IR (2 to 14 μm) scales linearly with disc radius
  const resWavelengthUm = +(2.2 + ((discRadiusNm - 110) / 330) * 9.8).toFixed(1);

  return (
    <div>
      <div style={s.Tag}>⚡ CHAPTER 4.7 — OPTICAL METROLOGY &amp; MICROBOLOMETER</div>
      <h2 style={s.SlideHeading}>
        Wafer Defect Scatterometry &amp; Multiphysics IR Microbolometer
      </h2>

      <div style={s.TabRow}>
        <button
          onClick={() => setAppMode("microbolometer")}
          style={{
            ...s.TabBtn,
            backgroundColor: appMode === "microbolometer" ? "#2563eb" : "#0f172a",
            color: appMode === "microbolometer" ? "#fff" : "#94a3b8",
          }}
        >
          1. Thermal IR Microbolometer + DEVICE Heat Solver 
        </button>
        <button
          onClick={() => setAppMode("metrology")}
          style={{
            ...s.TabBtn,
            backgroundColor: appMode === "metrology" ? "#2563eb" : "#0f172a",
            color: appMode === "metrology" ? "#fff" : "#94a3b8",
          }}
        >
          2. Optical Wafer Metrology &amp; SRAM Defect Detection 
        </button>
      </div>

      {appMode === "microbolometer" ? (
        <div style={s.Grid2}>
          <div style={s.Card}>
            <h3 style={s.CardTitle}>Metamaterial Microbolometer (FDTD + DEVICE Co-Simulation)</h3>
            <ul style={s.List}>
              <li>
                <strong>Thermal Imaging Pixel Architecture:</strong> Each pixel consists of a periodic array of metallic absorber discs on top of a thermally isolated <code style={s.Code}>Si₃N₄</code> membrane and a <strong>thermistor</strong> layer whose electrical resistance changes with temperature (<a href="https://optics.ansys.com/hc/en-us/articles/46600048159507" target="_blank" rel="noreferrer" style={s.Link}>Ansys Metamaterial Microbolometer</a>).
              </li>
              <li>
                <strong>Tuning Absorption Wavelength:</strong> FDTD sweeps the periodic disc radius (110–440 nm) to tune resonant absorption across the 2–14 μm thermal IR spectrum.
              </li>
              <li>
                <strong>Electro-Thermal Transient Simulation:</strong> Coupling absorbed optical power into Lumerical <strong>DEVICE (HEAT)</strong> computes the 3D steady-state temperature profile and transient heating/cooling curves (<code style={s.Code}>ΔT</code> vs. time in μs).
              </li>
            </ul>

            <div style={{ marginTop: "8px" }}>
              <label style={s.Label}>
                Periodic Absorber Disc Radius: <strong>{discRadiusNm} nm</strong> → Peak IR Absorption Wavelength:{" "}
                <strong style={{ color: "#facc15" }}>{resWavelengthUm} μm</strong>
              </label>
              <input
                type="range"
                min="110"
                max="440"
                step="10"
                value={discRadiusNm}
                onChange={(e) => setDiscRadiusNm(Number(e.target.value))}
                style={s.Slider}
              />
            </div>
          </div>

          {/* Visual Recreation of Page 14 4-Panel Microbolometer Figure */}
          <div style={s.SimBox}>
            <svg viewBox="0 0 445 180" style={{ width: "100%", height: "170px", background: "#050914", borderRadius: "8px" }}>
              {/* Top-Left: Layer Stack (Absorber / Thermistor / Si3N4 / Air Gap / Substrate) */}
              <text x="15" y="16" fill="#94a3b8" fontSize="9" fontWeight="bold">1. Layer Stack &amp; Disc Array</text>
              <rect x="25" y="24" width="110" height="7" fill="#eab308" />
              <text x="140" y="30" fill="#facc15" fontSize="8.5">Absorber Discs</text>
              <rect x="25" y="31" width="110" height="7" fill="#22c55e" />
              <text x="140" y="38" fill="#4ade80" fontSize="8.5">Thermistor</text>
              <rect x="15" y="38" width="130" height="16" fill="#94a3b8" />
              <text x="65" y="49" fill="#050914" fontSize="8.5" fontWeight="bold">Si₃N₄</text>
              <rect x="15" y="54" width="12" height="22" fill="#94a3b8" />
              <rect x="133" y="54" width="12" height="22" fill="#94a3b8" />
              <rect x="15" y="76" width="130" height="18" fill="#475569" />
              <text x="55" y="88" fill="#e2e8f0" fontSize="8.5">Substrate</text>

              {/* Top-Right: 2D Heatmap of Wavelength (2–14 μm) vs Disc Radius (110–440 nm) */}
              <text x="235" y="16" fill="#94a3b8" fontSize="9" fontWeight="bold">2. Absorption vs. Radius</text>
              <rect x="235" y="22" width="190" height="72" fill="#1e1b4b" stroke="#475569" />
              {/* Diagonal High-Absorption Resonance Ridge */}
              <line x1="242" y1="88" x2="418" y2="28" stroke="#ef4444" strokeWidth="10" opacity="0.85" />
              <line x1="242" y1="88" x2="418" y2="28" stroke="#facc15" strokeWidth="4" />
              {/* User Radius Marker */}
              <circle
                cx={235 + ((discRadiusNm - 110) / 330) * 190}
                cy={90 - ((discRadiusNm - 110) / 330) * 62}
                r="5"
                fill="#ffffff"
                stroke="#050914"
                strokeWidth="1.5"
              />
              <text x="235" y="104" fill="#94a3b8" fontSize="8.5">Radius: 110 → 440 nm (λ = {resWavelengthUm} μm)</text>

              {/* Bottom-Left: 3D Heated Suspended Membrane */}
              <polygon points="20,145 110,168 175,135 85,112" fill="#991b1b" stroke="#f87171" strokeWidth="1.5" />
              <line x1="20" y1="145" x2="20" y2="168" stroke="#38bdf8" strokeWidth="3" />
              <line x1="175" y1="135" x2="175" y2="158" stroke="#38bdf8" strokeWidth="3" />
              <text x="35" y="142" fill="#fef08a" fontSize="8.5" fontWeight="bold">3D Thermal Profile (ΔT)</text>

              {/* Bottom-Right: Transient ΔT(K) vs Time (0–1800 μs) */}
              <line x1="235" y1="165" x2="425" y2="165" stroke="#64748b" />
              <line x1="235" y1="165" x2="235" y2="112" stroke="#64748b" />
              <path d="M 235,165 Q 245,116 285,116 L 325,116 Q 335,162 395,165" fill="none" stroke="#38bdf8" strokeWidth="2" />
              <path d="M 235,165 Q 245,148 285,148 L 325,148 Q 335,163 395,165" fill="none" stroke="#facc15" strokeWidth="1.8" strokeDasharray="3,2" />
              <text x="335" y="128" fill="#38bdf8" fontSize="8.5">Transient ΔT (t)</text>
            </svg>
          </div>
        </div>
      ) : (
        <div style={s.Grid2}>
          <div style={s.Card}>
            <h3 style={s.CardTitle}>Optical Wafer Metrology &amp; Defect Scatterometry </h3>
            <ul style={s.List}>
              <li>
                <strong>Non-Destructive Wafer Inspection:</strong> Optical inspection systems illuminate patterned semiconductor wafers and analyze the reflected/scattered light to detect sub-wavelength particle defects.
              </li>
              <li>
                <strong>Optimizing Illumination &amp; Collection Modes:</strong> Using Lumerical FDTD, engineers simulate different <strong>input/output polarization states</strong>, <strong>spatial aperture masks</strong>, and <strong>tilting angles</strong> to maximize the scattered intensity contrast from a tiny silicon oxide (<code style={s.Code}>SiO₂</code>) particle defect sitting on a periodic <strong>SRAM wafer pattern</strong>!
              </li>
            </ul>
          </div>

          {/* Visual Recreation of Page 12 Figure */}
          <div style={s.SimBox}>
            <svg viewBox="0 0 440 170" style={{ width: "100%", height: "160px", background: "#050914", borderRadius: "8px" }}>
              {/* Left: Scatterometry Microscope Optical Train */}
              <circle cx="115" cy="24" r="16" fill="#f59e0b" />
              <text x="95" y="27" fill="#050914" fontSize="8.5" fontWeight="bold">Source</text>
              <rect x="108" y="42" width="14" height="85" fill="#93c5fd" opacity="0.35" />
              {/* Spatial & Polarization Control Plates */}
              <line x1="92" y1="55" x2="138" y2="55" stroke="#38bdf8" strokeWidth="3" />
              <line x1="92" y1="65" x2="138" y2="65" stroke="#facc15" strokeWidth="3" />
              {/* Beam Splitter + Detector Arm */}
              <rect x="102" y="75" width="26" height="18" fill="#60a5fa" opacity="0.6" />
              <rect x="45" y="75" width="57" height="14" fill="#93c5fd" opacity="0.35" />
              <rect x="28" y="68" width="16" height="30" fill="#f59e0b" rx="3" />
              <text x="18" y="110" fill="#fde047" fontSize="8.5">Detector</text>
              {/* Objective & Wafer Sample */}
              <polygon points="100,110 130,110 122,138 108,138" fill="#38bdf8" />
              <rect x="80" y="144" width="70" height="8" fill="#1e3a8a" stroke="#60a5fa" />
              <text x="88" y="162" fill="#94a3b8" fontSize="9">SRAM Wafer Sample</text>

              {/* Right: Simulated SRAM Pattern + Dark-Field Defect Scattering Image */}
              <rect x="215" y="18" width="205" height="125" fill="#fda4af" stroke="#475569" rx="4" />
              {[30, 50, 70, 90, 110].map((y) =>
                [230, 260, 290, 320, 350, 380].map((x) => (
                  <line key={`${x}-${y}`} x1={x} y1={y} x2={x + 12} y2={y - 8} stroke="#4c0519" strokeWidth="2.5" />
                ))
              )}
              {/* Dark-Field Scattered Intensity Inset Highlighting SiO2 Particle Defects */}
              <rect x="305" y="52" width="115" height="91" fill="#7f1d1d" stroke="#facc15" strokeWidth="1.5" />
              <circle cx="332" cy="118" r="8" fill="#ef4444" />
              <circle cx="382" cy="75" r="7" fill="#ef4444" />
              <circle cx="385" cy="118" r="10" fill="#facc15" />
              <circle cx="385" cy="118" r="4" fill="#1d4ed8" />
              <text x="218" y="158" fill="#cbd5e1" fontSize="9.5">
                Simulated SRAM Wafer with SiO₂ Particle Defects
              </text>
            </svg>
          </div>
        </div>
      )}
    </div>
  );
}

/* ============================================================================
   SLIDE 8: Verified Ansys Lumerical References & Chapter 4 Mastery Quiz
   ============================================================================ */
function Slide8ReferencesAndQuiz() {
  const [showAns, setShowAns] = useState(false);

  return (
    <div>
      <div style={s.Tag}>⚡ CHAPTER 4.8 — AUTHORITATIVE REFERENCES &amp; CHAPTER 4 QUIZ</div>
      <h2 style={s.SlideHeading}>
        Ansys Optics Knowledge Base Links &amp; Self-Assessment
      </h2>

      <div style={s.Grid2}>
        <div style={s.Card}>
          <h3 style={s.CardTitle}>Official Ansys Lumerical Documentation &amp; Papers</h3>
          <ul style={s.List}>
            <li style={{ marginBottom: "6px" }}>
              <a href="https://innovationspace.ansys.com/courses/courses/lumerical-fdtd-my-first-simulation/lessons/workflow-summary-lesson-5/" target="_blank" rel="noreferrer" style={s.Link}>
                Ansys Innovation Course: My First Simulation in Lumerical FDTD
              </a>
              : Official walkthrough of materials, structures, mesh override regions, sources, monitors, and pre-simulation checks.
            </li>
            <li style={{ marginBottom: "6px" }}>
              <a href="https://www.researchgate.net/publication/261400718_Lithography_simulation_for_the_fabrication_of_silicon_photonic_devices_with_deep-ultraviolet_lithography" target="_blank" rel="noreferrer" style={s.Link}>
                Xu Wang et al., IEEE Group IV Photonics (2012)
              </a>
              : <em>&ldquo;Lithography Simulation for the Fabrication of Silicon Photonic Devices with Deep-Ultraviolet Lithography&rdquo;</em> — Bragg waveguide benchmark.
            </li>
            <li style={{ marginBottom: "6px" }}>
              <a href="https://optics.ansys.com/hc/en-us/articles/360042358574-CMOS-image-sensor-Angular-response-3D" target="_blank" rel="noreferrer" style={s.Link}>
                Ansys Optics: 3D CMOS Image Sensor Angular Response
              </a>
              {" "}&amp;{" "}
              <a href="https://optics.ansys.com/hc/en-us/articles/360042160493-Bull-s-eye-aperture" target="_blank" rel="noreferrer" style={s.Link}>
                Plasmonic Bull&apos;s Eye Aperture
              </a>.
            </li>
            <li style={{ marginBottom: "6px" }}>
              <a href="https://optics.ansys.com/hc/en-us/articles/360042244874-Graphene-surface-conductivity-material-model" target="_blank" rel="noreferrer" style={s.Link}>
                Ansys Optics: Graphene Surface Conductivity Model
              </a>
              {" "}&amp;{" "}
              <a href="https://optics.ansys.com/hc/en-us/articles/46600048159507" target="_blank" rel="noreferrer" style={s.Link}>
                Metamaterial Microbolometer
              </a>.
            </li>
          </ul>
        </div>

        <div style={s.Card}>
          <h3 style={s.CardTitle}>Chapter 4 Mastery Self-Quiz</h3>
          <ol style={{ ...s.List, marginBottom: "12px" }}>
            <li style={{ marginBottom: "6px" }}>
              <strong>Q1 (FDTD Fundamentals):</strong> Why can FDTD produce a broadband transmission spectrum from a single simulation run?
            </li>
            <li style={{ marginBottom: "6px" }}>
              <strong>Q2 (Monitors &amp; Sources):</strong> Which monitor extracts the power coupled into a specific waveguide eigenmode, and which source separates total vs. scattered fields?
            </li>
            <li style={{ marginBottom: "6px" }}>
              <strong>Q3 (Bragg Grating Lithography):</strong> How does DUV lithography affect the 40 nm square teeth of a silicon Bragg grating and its stop-band spectrum?
            </li>
          </ol>

          <button onClick={() => setShowAns(!showAns)} style={s.ModeToggleBtn}>
            {showAns ? "Hide Answers" : "Reveal Answers"}
          </button>

          {showAns && (
            <div style={{ marginTop: "10px", padding: "10px", background: "#060a17", borderRadius: "8px", fontSize: "12px", color: "#cbd5e1", lineHeight: 1.55 }}>
              <div>• <strong>A1:</strong> Because FDTD solves Maxwell&apos;s equations in the time domain using a short broadband pulse and applies a Fourier Transform <code style={s.Code}>E(ω) = ℱ{"{E(t)}"}</code> inside frequency-domain monitors.</div>
              <div>• <strong>A2:</strong> The <strong>Mode Expansion Monitor</strong> (or Port) measures power in a specific waveguide mode; the <strong>TFSF (Total-Field Scattered-Field)</strong> source separates incident and scattered fields.</div>
              <div>• <strong>A3:</strong> Lithography rounds and smooths the square teeth into smaller sinusoidal ripples, narrowing the reflection bandwidth and reducing extinction depth compared to the ideal square design.</div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default function GettingStartedWithAnsysLumericalFDTDSection() {
  return (
    <Slideshow
      slides={[
        Slide1IntroAndNanoholeBenchmark,
        Slide2SimulationSetupWorkflow,
        Slide3IntegratedOpticsAndBraggLitho,
        Slide4CMOSImageSensor,
        Slide5OLEDExtraction,
        Slide6GrapheneAndBullseye,
        Slide7MetrologyAndMicrobolometer,
        Slide8ReferencesAndQuiz,
      ]}
    />
  );
}

/* ============================================================================
   SHARED DARK-NAVY PRESENTATION STYLES
   ============================================================================ */
const s = {
  Tag: {
    color: "#facc15",
    fontSize: "12px",
    fontWeight: 800,
    letterSpacing: "1.5px",
    textTransform: "uppercase",
    marginBottom: "8px",
  },
  SlideHeading: {
    fontSize: "25px",
    fontWeight: 800,
    color: "#ffffff",
    marginBottom: "12px",
  },
  BodyText: {
    fontSize: "13px",
    color: "#cbd5e1",
    lineHeight: 1.55,
    marginBottom: "10px",
  },
  Code: {
    color: "#facc15",
    fontFamily: "monospace",
    backgroundColor: "rgba(250, 204, 21, 0.1)",
    padding: "1px 5px",
    borderRadius: "4px",
  },
  Link: {
    color: "#38bdf8",
    textDecoration: "underline",
    fontWeight: 600,
  },
  TabRow: {
    display: "flex",
    flexWrap: "wrap",
    gap: "8px",
    marginBottom: "14px",
  },
  TabBtn: {
    padding: "7px 12px",
    borderRadius: "8px",
    border: "1px solid #1e293b",
    fontSize: "12px",
    fontWeight: 600,
    cursor: "pointer",
    transition: "all 0.2s ease",
  },
  Grid2: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))",
    gap: "16px",
    alignItems: "start",
  },
  Card: {
    backgroundColor: "#0f172a",
    border: "1px solid #1e293b",
    borderRadius: "12px",
    padding: "16px",
  },
  CardTitle: {
    fontSize: "14px",
    fontWeight: 700,
    color: "#38bdf8",
    marginBottom: "8px",
  },
  FormulaBox: {
    backgroundColor: "#060a17",
    border: "1px solid #1e3a8a",
    color: "#facc15",
    fontFamily: "monospace",
    padding: "8px 12px",
    borderRadius: "8px",
    fontSize: "12px",
    marginBottom: "10px",
    lineHeight: 1.5,
  },
  List: {
    color: "#cbd5e1",
    fontSize: "12.5px",
    lineHeight: 1.6,
    paddingLeft: "18px",
  },
  SimBox: {
    backgroundColor: "#0f172a",
    border: "1px solid #1e293b",
    borderRadius: "12px",
    padding: "14px",
  },
  ControlsGrid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(170px, 1fr))",
    gap: "12px",
    marginTop: "10px",
  },
  Label: {
    display: "block",
    fontSize: "12px",
    color: "#cbd5e1",
    marginBottom: "4px",
  },
  Slider: {
    width: "100%",
    accentColor: "#2563eb",
    cursor: "pointer",
  },
  ModeToggleBtn: {
    padding: "6px 12px",
    backgroundColor: "#1d4ed8",
    color: "#ffffff",
    border: "none",
    borderRadius: "6px",
    fontSize: "11.5px",
    fontWeight: 600,
    cursor: "pointer",
  },
};
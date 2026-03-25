export const modules = [
    {
        id: 'mechanics',
        title: 'Classical Mechanics',
        icon: '⚙️',
        color: '#6366f1',
        description: "Newton's laws, motion, forces, and energy. The foundation of how objects move and interact.",
        topics: [
            { name: "Newton's First Law", content: "An object at rest stays at rest, and an object in motion stays in motion unless acted upon by an external force. This is also known as the Law of Inertia. Imagine a hockey puck sliding on ice — it keeps going until friction or a wall stops it.", formula: "ΣF = 0 → v = constant" },
            { name: "Newton's Second Law", content: "Force equals mass times acceleration. The greater the mass, the more force needed to accelerate it. A truck needs more force to accelerate than a bicycle.", formula: "F = ma" },
            { name: "Newton's Third Law", content: "For every action, there is an equal and opposite reaction. When you push on a wall, the wall pushes back on you with equal force.", formula: "F₁₂ = −F₂₁" },
            { name: "Work & Energy", content: "Work is done when a force causes displacement. The work-energy theorem states that the net work done on an object equals its change in kinetic energy.", formula: "W = F·d·cos(θ), KE = ½mv²" },
            { name: "Conservation of Momentum", content: "In a closed system, the total momentum before a collision equals the total momentum after. This governs everything from billiard balls to rocket propulsion.", formula: "m₁v₁ + m₂v₂ = m₁v₁' + m₂v₂'" },
        ],
        difficulty: 'Beginner',
        duration: '45 min',
    },
    {
        id: 'waves',
        title: 'Waves & Optics',
        icon: '🌊',
        color: '#06b6d4',
        description: 'Sound, light, electromagnetic waves, refraction, and interference patterns.',
        topics: [
            { name: "Wave Properties", content: "Waves transfer energy without transferring matter. Key properties include wavelength (λ), frequency (f), amplitude, and speed. The relationship v = fλ connects them all.", formula: "v = fλ" },
            { name: "Sound Waves", content: "Sound is a longitudinal wave that travels through matter. It cannot travel through vacuum. The speed of sound in air at 20°C is about 343 m/s.", formula: "v = 331 + 0.6T (m/s)" },
            { name: "Light & EM Spectrum", content: "Light is an electromagnetic wave that can travel through vacuum at 3×10⁸ m/s. The EM spectrum ranges from radio waves to gamma rays.", formula: "c = 3 × 10⁸ m/s, E = hf" },
            { name: "Reflection & Refraction", content: "When light hits a boundary, it can reflect or refract. Snell's law describes how the angle changes when light passes between media.", formula: "n₁ sin(θ₁) = n₂ sin(θ₂)" },
            { name: "Interference & Diffraction", content: "When waves overlap, they can constructively or destructively interfere. Diffraction occurs when waves bend around obstacles or through openings.", formula: "d sin(θ) = mλ" },
        ],
        difficulty: 'Intermediate',
        duration: '50 min',
    },
    {
        id: 'electricity',
        title: 'Electricity & Magnetism',
        icon: '⚡',
        color: '#f59e0b',
        description: "Electric fields, circuits, Ohm's law, magnetism, and electromagnetic induction.",
        topics: [
            { name: "Electric Charge & Fields", content: "Electric charge comes in positive and negative. Like charges repel, opposites attract. Coulomb's law describes the force between charges.", formula: "F = kq₁q₂/r²" },
            { name: "Ohm's Law", content: "The current through a conductor is directly proportional to the voltage and inversely proportional to the resistance. This is the foundation of circuit analysis.", formula: "V = IR" },
            { name: "Series & Parallel Circuits", content: "In series circuits, current is the same through all components. In parallel circuits, voltage is the same across all branches.", formula: "R_series = R₁+R₂, 1/R_par = 1/R₁+1/R₂" },
            { name: "Magnetic Fields", content: "Moving charges create magnetic fields. A current-carrying wire generates a magnetic field in concentric circles around it (right-hand rule).", formula: "F = qvB sin(θ)" },
            { name: "Electromagnetic Induction", content: "A changing magnetic flux through a loop induces an EMF (voltage). This is how generators, transformers, and wireless charging work.", formula: "ε = −dΦ/dt" },
        ],
        difficulty: 'Intermediate',
        duration: '55 min',
    },
    {
        id: 'thermo',
        title: 'Thermodynamics',
        icon: '🔥',
        color: '#f43f5e',
        description: 'Heat, temperature, energy transfer, and the laws governing thermal systems.',
        topics: [
            { name: "Temperature & Heat", content: "Temperature measures the average kinetic energy of particles. Heat is the transfer of thermal energy between objects at different temperatures.", formula: "Q = mcΔT" },
            { name: "First Law", content: "Energy cannot be created or destroyed — only transformed. The change in internal energy equals heat added minus work done by the system.", formula: "ΔU = Q − W" },
            { name: "Second Law", content: "Entropy of an isolated system always increases. Heat flows spontaneously from hot to cold. No heat engine can be 100% efficient.", formula: "ΔS ≥ 0, η = 1 − T_cold/T_hot" },
            { name: "Ideal Gas Law", content: "Describes the behavior of ideal gases. Pressure, volume, temperature, and amount of gas are all related.", formula: "PV = nRT" },
            { name: "Heat Transfer", content: "Heat transfers through conduction (contact), convection (fluid motion), and radiation (electromagnetic waves). Each has different mechanisms and rates.", formula: "P = σεAT⁴ (radiation)" },
        ],
        difficulty: 'Advanced',
        duration: '50 min',
    },
    {
        id: 'quantum',
        title: 'Quantum Physics',
        icon: '🔬',
        color: '#8b5cf6',
        description: "Wave-particle duality, uncertainty principle, quantum states, and Schrödinger's equation.",
        topics: [
            { name: "Photoelectric Effect", content: "Light can knock electrons off metal surfaces, but only if the frequency is above a threshold. Einstein explained this by proposing light comes in packets (photons).", formula: "E = hf, KE_max = hf − φ" },
            { name: "Wave-Particle Duality", content: "All matter exhibits both wave and particle properties. Electrons can diffract like waves, and light can collide like particles. De Broglie showed matter has wavelength.", formula: "λ = h/p = h/(mv)" },
            { name: "Heisenberg Uncertainty", content: "You cannot simultaneously know both the exact position and exact momentum of a particle. The more precisely one is known, the less precisely the other can be determined.", formula: "ΔxΔp ≥ ℏ/2" },
            { name: "Quantum Energy Levels", content: "Electrons in atoms occupy discrete energy levels. They can jump between levels by absorbing or emitting photons of specific energies.", formula: "E_n = −13.6/n² eV (hydrogen)" },
            { name: "Schrödinger's Equation", content: "The fundamental equation of quantum mechanics that describes how the quantum state of a system changes over time. The wavefunction Ψ contains all information about the system.", formula: "iℏ ∂Ψ/∂t = ĤΨ" },
        ],
        difficulty: 'Advanced',
        duration: '60 min',
    },
    {
        id: 'relativity',
        title: 'Special Relativity',
        icon: '🚀',
        color: '#10b981',
        description: "Einstein's theory: time dilation, length contraction, and E=mc².",
        topics: [
            { name: "Postulates of Relativity", content: "1) The laws of physics are the same in all inertial frames. 2) The speed of light in vacuum is the same for all observers, regardless of their relative motion.", formula: "c = 3 × 10⁸ m/s (constant)" },
            { name: "Time Dilation", content: "A moving clock ticks slower compared to a stationary one. The faster you move, the slower time passes for you relative to a stationary observer.", formula: "t' = t/√(1 − v²/c²)" },
            { name: "Length Contraction", content: "Objects moving near the speed of light appear shorter in the direction of motion as measured by a stationary observer.", formula: "L' = L√(1 − v²/c²)" },
            { name: "Mass-Energy Equivalence", content: "Mass and energy are interchangeable. A small amount of mass contains an enormous amount of energy — this is the principle behind nuclear power and nuclear weapons.", formula: "E = mc²" },
            { name: "Relativistic Momentum", content: "At high speeds, classical momentum (p = mv) is insufficient. Relativistic momentum grows without bound as speed approaches c.", formula: "p = mv/√(1 − v²/c²)" },
        ],
        difficulty: 'Advanced',
        duration: '55 min',
    },
]

export const experiments = [
    {
        id: 'projectile',
        title: 'Projectile Motion',
        module: 'mechanics',
        icon: '🎯',
        color: '#6366f1',
        description: 'Launch a projectile and observe its parabolic trajectory. Adjust angle, velocity, and gravity.',
        tooltip: 'Change the launch angle and initial velocity to see how they affect the range and height of the projectile. Try finding the angle for maximum range!',
        variables: [
            { name: 'angle', label: 'Launch Angle (°)', min: 5, max: 85, default: 45, step: 1 },
            { name: 'velocity', label: 'Initial Velocity (m/s)', min: 5, max: 50, default: 20, step: 1 },
            { name: 'gravity', label: 'Gravity (m/s²)', min: 1, max: 20, default: 9.8, step: 0.1 },
        ],
        calculate: (vars) => {
            const rad = (vars.angle * Math.PI) / 180
            const range = (vars.velocity ** 2 * Math.sin(2 * rad)) / vars.gravity
            const maxHeight = (vars.velocity ** 2 * Math.sin(rad) ** 2) / (2 * vars.gravity)
            const flightTime = (2 * vars.velocity * Math.sin(rad)) / vars.gravity
            return { range: range.toFixed(2), maxHeight: maxHeight.toFixed(2), flightTime: flightTime.toFixed(2) }
        },
    },
    {
        id: 'pendulum',
        title: 'Simple Pendulum',
        module: 'mechanics',
        icon: '🔄',
        color: '#06b6d4',
        description: 'Experiment with a simple pendulum. Adjust length and gravity to observe period changes.',
        tooltip: 'A pendulum\'s period depends on its length and gravity, but NOT its mass. Try changing each variable to see what happens!',
        variables: [
            { name: 'length', label: 'String Length (m)', min: 0.1, max: 5, default: 1, step: 0.1 },
            { name: 'gravity', label: 'Gravity (m/s²)', min: 1, max: 25, default: 9.8, step: 0.1 },
            { name: 'amplitude', label: 'Amplitude (°)', min: 5, max: 45, default: 15, step: 1 },
        ],
        calculate: (vars) => {
            const period = 2 * Math.PI * Math.sqrt(vars.length / vars.gravity)
            const frequency = 1 / period
            return { period: period.toFixed(3), frequency: frequency.toFixed(3) }
        },
    },
    {
        id: 'ohms-law',
        title: "Ohm's Law Circuit",
        module: 'electricity',
        icon: '💡',
        color: '#f59e0b',
        description: 'Build a simple circuit and explore the relationship between voltage, current, and resistance.',
        tooltip: 'Ohm\'s Law (V=IR) is fundamental to electronics. Watch how increasing resistance decreases current at the same voltage.',
        variables: [
            { name: 'voltage', label: 'Voltage (V)', min: 1, max: 24, default: 12, step: 0.5 },
            { name: 'resistance', label: 'Resistance (Ω)', min: 1, max: 100, default: 10, step: 1 },
        ],
        calculate: (vars) => {
            const current = vars.voltage / vars.resistance
            const power = vars.voltage * current
            return { current: current.toFixed(3), power: power.toFixed(2) }
        },
    },
    {
        id: 'wave-sim',
        title: 'Wave Superposition',
        module: 'waves',
        icon: '〰️',
        color: '#8b5cf6',
        description: 'Combine two waves and see constructive and destructive interference in real time.',
        tooltip: 'Adjust the frequency and amplitude of two waves to see how they combine. When peaks align, you get constructive interference!',
        variables: [
            { name: 'freq1', label: 'Wave 1 Frequency (Hz)', min: 0.5, max: 5, default: 1, step: 0.1 },
            { name: 'amp1', label: 'Wave 1 Amplitude', min: 0.1, max: 2, default: 1, step: 0.1 },
            { name: 'freq2', label: 'Wave 2 Frequency (Hz)', min: 0.5, max: 5, default: 1.5, step: 0.1 },
            { name: 'amp2', label: 'Wave 2 Amplitude', min: 0.1, max: 2, default: 1, step: 0.1 },
        ],
        calculate: (vars) => {
            const beatFreq = Math.abs(vars.freq1 - vars.freq2)
            const maxAmp = vars.amp1 + vars.amp2
            const minAmp = Math.abs(vars.amp1 - vars.amp2)
            return { beatFrequency: beatFreq.toFixed(2), maxAmplitude: maxAmp.toFixed(2), minAmplitude: minAmp.toFixed(2) }
        },
    },
    {
        id: 'gas-law',
        title: 'Ideal Gas Simulator',
        module: 'thermo',
        icon: '🫧',
        color: '#f43f5e',
        description: 'Explore the ideal gas law by changing pressure, volume, and temperature.',
        tooltip: 'PV=nRT connects all gas properties. Increase temperature while keeping volume constant — watch the pressure rise!',
        variables: [
            { name: 'pressure', label: 'Pressure (atm)', min: 0.5, max: 10, default: 1, step: 0.1 },
            { name: 'volume', label: 'Volume (L)', min: 0.5, max: 50, default: 22.4, step: 0.1 },
            { name: 'moles', label: 'Moles (n)', min: 0.1, max: 5, default: 1, step: 0.1 },
        ],
        calculate: (vars) => {
            const R = 0.0821
            const temp = (vars.pressure * vars.volume) / (vars.moles * R)
            return { temperature: temp.toFixed(1) + ' K', tempCelsius: (temp - 273.15).toFixed(1) + ' °C' }
        },
    },
    {
        id: 'time-dilation',
        title: 'Time Dilation',
        module: 'relativity',
        icon: '⏰',
        color: '#10b981',
        description: "See how time slows down at relativistic speeds. Experience Einstein's special relativity.",
        tooltip: "As an object approaches the speed of light, time slows down for it relative to a stationary observer. This is real physics — GPS satellites must account for it!",
        variables: [
            { name: 'speed', label: 'Speed (% of c)', min: 0, max: 99.9, default: 50, step: 0.1 },
            { name: 'properTime', label: 'Proper Time (years)', min: 1, max: 100, default: 10, step: 1 },
        ],
        calculate: (vars) => {
            const beta = vars.speed / 100
            const gamma = 1 / Math.sqrt(1 - beta * beta)
            const dilatedTime = vars.properTime * gamma
            return { lorentzFactor: gamma.toFixed(4), dilatedTime: dilatedTime.toFixed(2) + ' years', timeDifference: (dilatedTime - vars.properTime).toFixed(2) + ' years' }
        },
    },
]

export const quizzes = [
    {
        id: 'mechanics-quiz',
        moduleId: 'mechanics',
        title: 'Classical Mechanics',
        icon: '⚙️',
        color: '#6366f1',
        questions: [
            {
                q: "What is Newton's First Law also known as?",
                options: ['Law of Gravity', 'Law of Inertia', 'Law of Action-Reaction', 'Law of Acceleration'],
                correct: 1,
                explanation: "Newton's First Law is the Law of Inertia — objects maintain their state of motion unless acted upon by an external force.",
            },
            {
                q: 'If a 5 kg object accelerates at 3 m/s², what force is applied?',
                options: ['8 N', '15 N', '1.67 N', '2 N'],
                correct: 1,
                explanation: 'Using F = ma: F = 5 kg × 3 m/s² = 15 N.',
            },
            {
                q: 'Which quantity is conserved in an elastic collision?',
                options: ['Only momentum', 'Only kinetic energy', 'Both momentum and kinetic energy', 'Neither'],
                correct: 2,
                explanation: 'In elastic collisions, both momentum AND kinetic energy are conserved.',
            },
            {
                q: 'What is the SI unit of work?',
                options: ['Watt', 'Newton', 'Joule', 'Pascal'],
                correct: 2,
                explanation: 'Work is measured in Joules (J). 1 J = 1 N·m.',
            },
            {
                q: 'A ball is thrown upward. At the highest point, its acceleration is:',
                options: ['Zero', '9.8 m/s² downward', '9.8 m/s² upward', 'Depends on the mass'],
                correct: 1,
                explanation: 'Gravity always acts downward at ~9.8 m/s², even at the highest point where velocity is momentarily zero.',
            },
        ],
    },
    {
        id: 'waves-quiz',
        moduleId: 'waves',
        title: 'Waves & Optics',
        icon: '🌊',
        color: '#06b6d4',
        questions: [
            {
                q: 'What type of wave is sound?',
                options: ['Transverse', 'Longitudinal', 'Electromagnetic', 'Standing'],
                correct: 1,
                explanation: 'Sound is a longitudinal wave — particles vibrate parallel to the direction of wave propagation.',
            },
            {
                q: 'What happens when light enters a denser medium?',
                options: ['It speeds up', 'It bends away from normal', 'It bends toward normal', 'It keeps straight'],
                correct: 2,
                explanation: "When light enters a denser medium, it slows down and bends toward the normal (Snell's law).",
            },
            {
                q: 'The speed of light in vacuum is approximately:',
                options: ['3 × 10⁶ m/s', '3 × 10⁸ m/s', '3 × 10¹⁰ m/s', '3 × 10⁵ m/s'],
                correct: 1,
                explanation: 'The speed of light in vacuum is approximately 3 × 10⁸ m/s or about 300,000 km/s.',
            },
            {
                q: 'Two waves with the same frequency and opposite phases produce:',
                options: ['Constructive interference', 'Destructive interference', 'Standing wave', 'Diffraction'],
                correct: 1,
                explanation: 'When two waves are 180° out of phase (opposite phases), they cancel each other — destructive interference.',
            },
            {
                q: 'Which color of visible light has the highest frequency?',
                options: ['Red', 'Green', 'Blue', 'Violet'],
                correct: 3,
                explanation: 'Violet light has the highest frequency (~750 THz) and shortest wavelength in the visible spectrum.',
            },
        ],
    },
    {
        id: 'electricity-quiz',
        moduleId: 'electricity',
        title: 'Electricity & Magnetism',
        icon: '⚡',
        color: '#f59e0b',
        questions: [
            {
                q: "According to Ohm's Law, if voltage doubles and resistance stays the same, current will:",
                options: ['Stay the same', 'Double', 'Halve', 'Quadruple'],
                correct: 1,
                explanation: "V = IR, so if V doubles and R stays the same, I must double.",
            },
            {
                q: 'The total resistance of two 10Ω resistors in parallel is:',
                options: ['20 Ω', '10 Ω', '5 Ω', '0.2 Ω'],
                correct: 2,
                explanation: '1/R_total = 1/10 + 1/10 = 2/10. So R_total = 5 Ω.',
            },
            {
                q: 'What is the SI unit of electric charge?',
                options: ['Volt', 'Ampere', 'Coulomb', 'Ohm'],
                correct: 2,
                explanation: 'Electric charge is measured in Coulombs (C). 1 C = 1 A·s.',
            },
            {
                q: "Faraday's law relates:",
                options: ['Voltage and current', 'Changing magnetic flux and induced EMF', 'Electric charge and force', 'Power and resistance'],
                correct: 1,
                explanation: "Faraday's law: a changing magnetic flux through a loop induces an EMF (ε = −dΦ/dt).",
            },
            {
                q: 'Which hand rule is used for the force on a current-carrying conductor?',
                options: ['Left-hand rule', 'Right-hand rule', 'Either hand', 'No rule exists'],
                correct: 0,
                explanation: "Fleming's left-hand rule (motor rule) gives the force direction on a current-carrying conductor in a magnetic field.",
            },
        ],
    },
    {
        id: 'quantum-quiz',
        moduleId: 'quantum',
        title: 'Quantum Physics',
        icon: '🔬',
        color: '#8b5cf6',
        questions: [
            {
                q: 'Who explained the photoelectric effect?',
                options: ['Newton', 'Bohr', 'Einstein', 'Heisenberg'],
                correct: 2,
                explanation: 'Einstein explained the photoelectric effect in 1905, proposing that light comes in discrete packets (photons). He won the Nobel Prize for this.',
            },
            {
                q: 'The Heisenberg Uncertainty Principle states that:',
                options: [
                    'Electrons orbit in defined paths',
                    'Position and momentum cannot both be precisely known',
                    'Energy is always conserved',
                    'Light is always a wave',
                ],
                correct: 1,
                explanation: "You can't simultaneously know the exact position and momentum of a particle: ΔxΔp ≥ ℏ/2.",
            },
            {
                q: 'What does the de Broglie wavelength describe?',
                options: ['The color of light', 'The wave nature of matter', 'Sound frequency', 'Electric field strength'],
                correct: 1,
                explanation: 'De Broglie showed all matter has wave-like properties with wavelength λ = h/p.',
            },
            {
                q: 'In the hydrogen atom, the ground state energy is:',
                options: ['+13.6 eV', '−13.6 eV', '0 eV', '−3.4 eV'],
                correct: 1,
                explanation: 'The ground state (n=1) energy of hydrogen is −13.6 eV. The negative sign indicates the electron is bound.',
            },
            {
                q: "What does Ψ (psi) represent in Schrödinger's equation?",
                options: ['Temperature', 'Wave function', 'Magnetic flux', 'Electric potential'],
                correct: 1,
                explanation: 'Ψ is the wave function. |Ψ|² gives the probability density of finding a particle at a given position.',
            },
        ],
    },
]

// Structured MSBTE K-Scheme unit-wise study notes mapped by course code and unit index (0..4).
// Aligned with official MSBTE syllabi for 316313 and 315301.

export const UNIT_NOTES = {
  "316313": [
    {
      unit: 0,
      title: "Unit I: Introduction of AI and ML",
      marks: 14,
      hours: 9,
      levelSplit: "R:6  U:6  A:2",
      sections: [
        {
          heading: "1.1 Introduction of AI",
          points: [
            "Artificial Intelligence (AI): Simulation of human intelligence processes (learning, reasoning, self-correction) by computer systems.",
            "Types of AI: Narrow/Weak AI (task-specific like Siri, spam filters), General/Strong AI (human-level reasoning across tasks), Super AI (hypothetical beyond human intelligence).",
            "Applications: Healthcare diagnostics, autonomous vehicles, fraud detection, chatbots, recommendation engines."
          ]
        },
        {
          heading: "1.2 Machine Learning & Deep Learning",
          points: [
            "Supervised Learning: Trained on labeled input-output pairs (e.g., classification, regression).",
            "Unsupervised Learning: Finds hidden patterns/clusters in unlabeled data (e.g., K-means clustering).",
            "Reinforcement Learning: Agent learns optimal policy through trial-and-error using rewards and penalties from an environment.",
            "Deep Learning & Neural Networks: Multi-layer artificial neural networks that automatically learn hierarchical features from large datasets.",
            "Hierarchy: Deep Learning ⊂ Machine Learning ⊂ Artificial Intelligence."
          ]
        },
        {
          heading: "1.3 Generative AI & Transformers",
          points: [
            "Generative AI: Models that create new content — Text (LLMs), Images (Diffusion/GANs), Music & Audio, and Video.",
            "Self-Attention: Lets each token weigh the relevance of all other tokens in the sequence.",
            "Multi-Head Attention: Runs multiple attention heads in parallel to capture different syntactic and semantic relationships.",
            "Positional Encoding: Added to token embeddings so Transformers know word order (since self-attention processes tokens in parallel).",
            "Feed-Forward Network, Layer Normalization & Encoder-Decoder: Stabilize deep training and map input sequences to generated outputs."
          ]
        },
        {
          heading: "1.4 AI & ML in Digital Security",
          points: [
            "AI-Powered Cyber Attacks: Automated phishing, smart malware, and vulnerability discovery.",
            "Adversarial AI & Evasion Attack: Subtly modifying inputs at inference time (e.g., altering pixels on a stop sign) to fool a trained model.",
            "AI Poisoning Attack: Corrupting the training dataset with malicious/mislabeled samples so the model learns wrong behavior.",
            "Protection Measures: Turn on Multi-Factor Authentication (MFA), use super strong passwords, keep all software updated, secure your network, and secure mobile devices."
          ]
        }
      ]
    },
    {
      unit: 1,
      title: "Unit II: Internet of Things",
      marks: 16,
      hours: 10,
      levelSplit: "R:6  U:6  A:4",
      sections: [
        {
          heading: "2.1 Introduction to IoT",
          points: [
            "IoT: Network of physical objects ('things') embedded with sensors, software, and connectivity to exchange data over the internet.",
            "Characteristics: Dynamic & self-adapting, self-configuring, interoperable communication protocols, unique identity, integrated into information networks.",
            "Advantages: Automation, real-time monitoring, efficiency, predictive maintenance.",
            "Limitations: Security & privacy vulnerabilities, device compatibility/standards issues, high power/network dependency."
          ]
        },
        {
          heading: "2.2 Design & Architecture of IoT",
          points: [
            "Physical Design: Refers to IoT hardware ('things') and communication protocols (HTTP, MQTT, CoAP, Zigbee, BLE).",
            "Logical Design: Abstract functional blocks (Device, Communication, Services, Management, Security, Application) and communication models (Request-Response, Publish-Subscribe).",
            "4-Layer IoT Architecture: Perception/Sensor Layer → Network/Gateway Layer → Processing/Middleware Layer → Application Layer."
          ]
        },
        {
          heading: "2.3 Sensors and Actuators",
          points: [
            "Sensors: Input devices that measure physical parameters (temperature, humidity, motion, light) and convert them into electrical/digital signals.",
            "Actuators: Output devices that receive control signals and perform physical actions (motors, relays, valves, servos)."
          ]
        },
        {
          heading: "2.4 5G & Next Generation Network (NGN)",
          points: [
            "5G Characteristics: Ultra-low latency (URLLC), high data rates (eMBB), and massive device density (mMTC) — ideal for autonomous vehicles and smart cities.",
            "Media Gateway (MG): Translates media streams between different network formats (e.g., PSTN TDM to IP packets).",
            "Media Gateway Controller (MGC): Softswitch that handles call control, signaling, and routing instructions to the MG.",
            "Application Server: Hosts value-added services and business logic (VoIP features, messaging, IoT services)."
          ]
        },
        {
          heading: "2.5 IoT and Cloud Computing",
          points: [
            "Cloud-Based IoT Architecture: Combines edge/IoT devices with elastic cloud storage, big-data analytics, device management, and remote dashboards."
          ]
        }
      ]
    },
    {
      unit: 2,
      title: "Unit III: Blockchain Technology",
      marks: 12,
      hours: 8,
      levelSplit: "R:4  U:6  A:2",
      sections: [
        {
          heading: "3.1 Basics of Blockchain",
          points: [
            "Blockchain: A distributed, append-only digital ledger shared across a peer-to-peer network.",
            "Key Features: Decentralization (no single central authority), Transparency (verifiable shared ledger), Immutability (once recorded, blocks cannot be altered).",
            "Traditional vs Blockchain: Traditional DBs are centralized with a single point of failure; Blockchains are replicated across nodes with cryptographic consensus."
          ]
        },
        {
          heading: "3.2 Blockchain Architecture",
          points: [
            "Block Structure: Contains Block Header (Version, Previous Block Hash, Merkle Root, Timestamp, Nonce) and Transaction List.",
            "Previous Block Hash: Cryptographically chains each block to its predecessor so tampering with one block invalidates all following blocks."
          ]
        },
        {
          heading: "3.3 Types of Blockchain",
          points: [
            "Public Blockchain: Open and permissionless; anyone can join, read, and validate (e.g., Bitcoin, Ethereum).",
            "Private Blockchain: Controlled by a single organization with restricted access.",
            "Consortium Blockchain: Governed by a group of pre-selected organizations (e.g., inter-bank networks).",
            "Hybrid Blockchain: Combines private data control with selective public verification."
          ]
        },
        {
          heading: "3.4–3.6 Applications, Smart Contracts & Challenges",
          points: [
            "Applications: Finance (cross-border payments), Healthcare (patient-consent EHR audit trails), Supply Chain (provenance & anti-counterfeit), Gaming (NFTs/assets).",
            "Smart Contracts: Self-executing code stored on-chain that runs automatically when predefined conditions are met.",
            "Challenges: Scalability/throughput limits, high energy usage (Proof-of-Work), regulatory uncertainty, and key management."
          ]
        }
      ]
    },
    {
      unit: 3,
      title: "Unit IV: Immersive Technology and Sustainable Computing",
      marks: 12,
      hours: 8,
      levelSplit: "R:6  U:4  A:2",
      sections: [
        {
          heading: "4.1–4.2 Immersive Technologies & Applications",
          points: [
            "Augmented Reality (AR): Overlays digital 3D objects onto the live real-world view.",
            "Virtual Reality (VR): Completely immerses the user in a simulated digital environment via a headset.",
            "Mixed Reality (MR): Anchors virtual objects to physical surfaces so digital and real objects interact in real time.",
            "Extended Reality (XR): Umbrella term covering AR, VR, and MR.",
            "Haptic Technology: Simulates touch, vibration, and force feedback.",
            "Applications: Medical surgery simulation, employee safety training, virtual classrooms, retail previews, gaming."
          ]
        },
        {
          heading: "4.3 Green Computing",
          points: [
            "Green Computing: Designing, using, and disposing of computing resources to minimize environmental impact.",
            "Energy-Efficient Data Centers: Server virtualization, smart cooling (free-air/liquid cooling), and lowering Power Usage Effectiveness (PUE).",
            "E-Waste Management & Recycling: Prevents toxic heavy metals (lead, mercury, cadmium) from polluting landfills and recovers gold, copper, and rare earths."
          ]
        },
        {
          heading: "4.4 Quantum Computing",
          points: [
            "Qubit: Basic unit of quantum information; unlike a classical bit (0 or 1), a qubit can exist in superposition.",
            "Superposition & Entanglement: Enable quantum computers to explore massive solution spaces in parallel.",
            "Applications: Cryptography, drug discovery/molecular simulation, logistics optimization, financial modeling."
          ]
        }
      ]
    },
    {
      unit: 4,
      title: "Unit V: Digital Forensics and Ethical Hacking",
      marks: 16,
      hours: 10,
      levelSplit: "R:6  U:6  A:4",
      sections: [
        {
          heading: "5.1–5.2 Digital Forensics & Evidence Handling",
          points: [
            "Core Rule: Never modify original evidence; always create a verified bit-stream forensic image and work on the copy.",
            "Chain of Custody: Chronological log documenting everyone who collected, handled, transferred, and analyzed evidence.",
            "Process: Identification → Preservation → Collection → Examination → Analysis → Presentation."
          ]
        },
        {
          heading: "5.3 Digital Forensic Investigation Models",
          points: [
            "DFRWS (2001): Foundational linear model (Identification, Preservation, Collection, Examination, Analysis, Presentation, Decision).",
            "ADFM (Abstract Digital Forensics Model): Adds 'Preparation' before and 'Returning Evidence' after investigation.",
            "IDIP (Integrated Digital Investigation Process): Combines physical and digital crime scene investigation phases.",
            "EEDIP (End-to-End Digital Investigation Process) & UMDFPM (UML Modeling of Digital Forensic Process Model): Formalize end-to-end and object-oriented workflows."
          ]
        },
        {
          heading: "5.4–5.5 Ethical Hacking & Attack Types",
          points: [
            "Hacker Types: White Hat (authorized ethical testing), Black Hat (malicious unauthorized), Grey Hat (without permission but without malicious intent).",
            "Network Hacking: AI-powered phishing scams, Ransomware 2.0, IoT exploits, Deepfake social engineering.",
            "OS Hacking: OS downgrade attacks, firmware-level exploits.",
            "Application Hacking: Advanced Web Application Firewall (WAF) bypass techniques, Zero-day exploits (flaws with no vendor patch yet)."
          ]
        },
        {
          heading: "5.6 Cyber Laws & Policies (India)",
          points: [
            "IT Act 2000 & 2008 Amendment: Primary Indian law governing e-commerce, digital signatures, and cybercrime offenses.",
            "National Cyber Security Policy (NCSP) 2013: Framework to protect critical information infrastructure.",
            "DPDP Act 2023 (Digital Personal Data Protection): Regulates personal data processing with user consent and data fiduciary obligations.",
            "CCPWC Scheme (2018): Cyber Crime Prevention against Women and Children — funds forensic labs and reporting portals."
          ]
        }
      ]
    }
  ],

  "315301": [
    {
      unit: 0,
      title: "Unit I: Introduction to Management",
      marks: 18,
      hours: 13,
      levelSplit: "R:8  U:6  A:4",
      sections: [
        {
          heading: "1.1–1.2 Evolution (IKS) & Management Basics",
          points: [
            "Indian Knowledge System (IKS): Ancient texts like Kautilya's Arthashastra emphasize ethical governance, strategic planning, resource stewardship, and accountability.",
            "Management Functions: Planning, Organizing, Staffing, Directing, and Controlling (POSDC).",
            "Characteristics: Goal-oriented, universal, continuous process, group activity, dynamic."
          ]
        },
        {
          heading: "1.3 Taylor & Fayol Principles",
          points: [
            "F. W. Taylor (Father of Scientific Management): Standardized work, time & motion study, scientific selection, and 'Mental Revolution' (mutual cooperation between workers and managers).",
            "Henri Fayol's 14 Principles: Includes Division of Work, Authority & Responsibility, Discipline, Unity of Command (one boss per employee), Unity of Direction, Scalar Chain, Equity, and Esprit de Corps."
          ]
        },
        {
          heading: "1.4 Levels & Supervisory Functions",
          points: [
            "Top Level: Board, CEO — long-term strategy & policy.",
            "Middle Level: Department Heads — coordinate plans & resources.",
            "Supervisory / Lower Level: Directly oversee workers, assign daily tasks, maintain discipline, and ensure safety."
          ]
        },
        {
          heading: "1.5–1.6 Self-Management & Managerial Skills",
          points: [
            "Self-Management Skills: Self-awareness, self-discipline, motivation, goal setting, time management, decision making, stress management, work-life balance, multitasking.",
            "Managerial Skills: Negotiation, team management, conflict resolution, constructive feedback, leadership."
          ]
        }
      ]
    },
    {
      unit: 1,
      title: "Unit II: Product, Operations and Project Management",
      marks: 12,
      hours: 8,
      levelSplit: "R:2  U:4  A:6",
      sections: [
        {
          heading: "2.1 Creativity & Innovation Techniques",
          points: [
            "Brainstorming: Generate maximum ideas freely without immediate criticism.",
            "Reverse Brainstorming: Ask how to cause/worsen the problem, then flip those ideas into preventive solutions.",
            "Morphological Analysis: Break a problem into independent parameters and combine them in a matrix.",
            "Six Thinking Hats (Edward de Bono): White (facts), Red (emotions), Black (risks/caution), Yellow (benefits), Green (creativity), Blue (process control)."
          ]
        },
        {
          heading: "2.2–2.4 NPD, Change & Agile Product Management",
          points: [
            "New Product Development (NPD) & Change Management: Structured product creation paired with helping teams adopt new processes smoothly.",
            "Agile Manifesto Values: Individuals & interactions over processes/tools; Working software over comprehensive docs; Customer collaboration over contract negotiation; Responding to change over following a rigid plan."
          ]
        },
        {
          heading: "2.5–2.6 Project Management & Tools",
          points: [
            "4 Ps of Project Management: People, Product, Process, Project.",
            "PERT (Program Evaluation & Review Technique): Uses probabilistic 3-time estimates (optimistic, most likely, pessimistic) for uncertain R&D projects.",
            "CPM (Critical Path Method): Uses deterministic durations; the Critical Path is the longest sequence of dependent tasks (zero float) that sets minimum project duration.",
            "Gantt Chart: Horizontal bar chart plotting tasks against a calendar timeline."
          ]
        }
      ]
    },
    {
      unit: 2,
      title: "Unit III: Management Practices",
      marks: 14,
      hours: 8,
      levelSplit: "R:4  U:4  A:6",
      sections: [
        {
          heading: "3.1 Quality Management Tools",
          points: [
            "Quality Circle: Small voluntary group of workers meeting regularly to solve workplace quality problems.",
            "Kaizen: Japanese philosophy of continuous, incremental improvement involving everyone.",
            "Six Sigma: Data-driven methodology aiming for 3.4 defects per million opportunities (DPMO).",
            "TQM (Total Quality Management): Organization-wide commitment to customer-focused quality."
          ]
        },
        {
          heading: "3.2 Lean Tools: 5S, Kanban, TPM",
          points: [
            "5S Methodology: Sort (Seiri), Set in order (Seiton), Shine (Seiso), Standardize (Seiketsu), Sustain (Shitsuke).",
            "Kanban: Visual pull-based scheduling system using cards/boards to limit work-in-progress (WIP).",
            "TPM (Total Productive Maintenance): Operators perform daily autonomous maintenance to achieve zero breakdowns and zero defects."
          ]
        },
        {
          heading: "3.3–3.5 ISO Standards, ERP & Servicescape",
          points: [
            "ISO 9001:2016: International standard for Quality Management Systems (QMS).",
            "ISO 14000: Environmental Management Systems (EMS) standard.",
            "OSHA / OSHWC 2020: Workplace occupational safety, health, and working conditions regulations.",
            "ERP (Enterprise Resource Planning): Integrates finance, HR, inventory, and production in one unified system (e.g., SAP, Odoo).",
            "Servicescape: Physical environment (layout, lighting, signage, ambiance) where a service is delivered."
          ]
        }
      ]
    },
    {
      unit: 3,
      title: "Unit IV: Marketing Management",
      marks: 12,
      hours: 8,
      levelSplit: "R:2  U:4  A:6",
      sections: [
        {
          heading: "4.1 Seven P's of Marketing",
          points: [
            "Classic 4 P's: Product, Price, Place (distribution), Promotion.",
            "Extended 3 P's for Services: People (staff/customers), Process (service delivery flow), Physical Evidence (tangible cues like clean reception, uniforms, receipts)."
          ]
        },
        {
          heading: "4.2 Needs, Wants, Demands & CRM",
          points: [
            "Need: Basic human requirement (food, shelter, safety).",
            "Want: Need shaped by culture and personality.",
            "Demand: Want backed by ability and willingness to pay.",
            "CRM (Customer Relationship Management): Managing customer interactions to build loyalty and retention."
          ]
        },
        {
          heading: "4.3–4.4 Marketing Types & Event Management",
          points: [
            "Traditional Marketing: Print newspapers, TV, radio, billboards.",
            "Digital Marketing: SEO, social media, email automation, real-time analytics & targeted reach.",
            "Event Management: Planning corporate, cultural, trade, and educational events — plus Crisis Management plans for emergencies (safety, power, weather)."
          ]
        }
      ]
    },
    {
      unit: 4,
      title: "Unit V: Supply Chain & Human Resource Management",
      marks: 14,
      hours: 8,
      levelSplit: "R:4  U:4  A:6",
      sections: [
        {
          heading: "5.1–5.3 Supply Chain & Logistics",
          points: [
            "Supply Chain Management (SCM): Coordinating materials, information, and finances from raw suppliers to end customers.",
            "Components: Procurement, manufacturing, warehousing/inventory management, transportation/logistics.",
            "Role of IT in SCM: Barcode/RFID tracking, ERP integration, real-time inventory visibility, demand forecasting."
          ]
        },
        {
          heading: "5.4–5.5 Human Resource Management (HRM)",
          points: [
            "HRM: Treating employees as valuable human capital whose growth aligns with organizational goals.",
            "Recruitment vs Selection: Recruitment attracts a broad pool of applicants; Selection screens and filters to hire the best fit.",
            "Training: Improves job-specific skills and knowledge for an employee's current role."
          ]
        },
        {
          heading: "5.6 Supervision & Leadership Styles",
          points: [
            "Qualities of a Successful Supervisor: Clear communication, fairness, empathy, accountability, technical competence.",
            "Autocratic Leadership: Centralized quick decisions — best for emergencies/crises.",
            "Democratic / Participative Leadership: Consults team members before deciding — boosts morale and innovation.",
            "Laissez-Faire Leadership: Gives skilled experts high autonomy with minimal interference."
          ]
        }
      ]
    }
  ]
};

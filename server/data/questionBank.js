// Built-in MSBTE exam-style MCQ bank mapped by subject code and unit index (0..4).
// Levels: "Easy", "Mixed", "Exam-style (hard)"

export const QUESTION_BANK = {
  "316313": [
    // Unit 0: Introduction to AI and ML
    {
      unit: 0,
      level: "Easy",
      q: "Which type of machine learning uses labeled input-output pairs to train a model?",
      o: ["Supervised learning", "Unsupervised learning", "Reinforcement learning", "Transfer clustering"],
      a: 0,
      e: "Supervised learning trains models on labeled datasets where each input has a known target output."
    },
    {
      unit: 0,
      level: "Easy",
      q: "In reinforcement learning, an agent learns optimal behavior primarily through:",
      o: ["Rewards and penalties from the environment", "Unlabeled clustering of data", "Manual rule coding", "Principal component analysis"],
      a: 0,
      e: "Reinforcement learning agents interact with an environment and receive rewards or penalties to learn a policy."
    },
    {
      unit: 0,
      level: "Mixed",
      q: "Which statement accurately describes the relationship between AI, Machine Learning, and Deep Learning?",
      o: [
        "Deep Learning is a subset of Machine Learning, which is a subset of AI",
        "Machine Learning is a subset of Deep Learning, which is a subset of AI",
        "AI and Deep Learning are completely independent fields",
        "Deep Learning only applies to rule-based expert systems"
      ],
      a: 0,
      e: "Artificial Intelligence is the broad field, Machine Learning is a subset of AI, and Deep Learning uses multi-layer neural networks as a subset of ML."
    },
    {
      unit: 0,
      level: "Exam-style (hard)",
      q: "In a Transformer architecture, why is positional encoding added to input token embeddings?",
      o: [
        "Self-attention processes tokens in parallel and lacks inherent sequence order information",
        "To reduce the vocabulary size before tokenization",
        "To replace the feed-forward neural network layer",
        "To convert supervised data into unsupervised clusters"
      ],
      a: 0,
      e: "Unlike RNNs, self-attention has no recurrence, so positional encoding injects token order into the embeddings."
    },
    {
      unit: 0,
      level: "Exam-style (hard)",
      q: "What is the primary advantage of Multi-Head Attention over single-head self-attention in Transformers?",
      o: [
        "It lets the model attend to information from different representation subspaces simultaneously",
        "It eliminates the need for layer normalization",
        "It removes the decoder block from sequence-to-sequence models",
        "It guarantees zero hallucinations during text generation"
      ],
      a: 0,
      e: "Multi-head attention runs multiple attention heads in parallel so the model can capture different relationships (syntax, semantics, coreference) at once."
    },
    {
      unit: 0,
      level: "Mixed",
      q: "Which component of a Transformer block stabilizes training by normalizing activations across features for each token?",
      o: ["Layer normalization", "Max pooling", "K-means clustering", "Tokenization"],
      a: 0,
      e: "Layer normalization normalizes the activations of each sample across its feature dimensions, stabilizing deep Transformer training."
    },
    {
      unit: 0,
      level: "Mixed",
      q: "An attacker subtly modifies an input image so a vision model misclassifies a stop sign as a speed limit sign. This is an example of:",
      o: ["Adversarial evasion attack", "Data deduplication", "Multi-factor authentication", "Model quantization"],
      a: 0,
      e: "Evasion attacks craft adversarial inputs at inference time to fool a trained ML model into making wrong predictions."
    },
    {
      unit: 0,
      level: "Exam-style (hard)",
      q: "How does an AI data poisoning attack differ from an evasion attack?",
      o: [
        "Poisoning corrupts the training dataset, whereas evasion manipulates inputs at inference time",
        "Poisoning only targets hardware sensors, whereas evasion targets databases",
        "Poisoning improves model accuracy, whereas evasion reduces latency",
        "There is no difference; both happen only after deployment"
      ],
      a: 0,
      e: "Data poisoning injects malicious or mislabeled samples into training data to compromise the learned model, while evasion alters test inputs."
    },
    {
      unit: 0,
      level: "Easy",
      q: "Which of the following is an example of Generative AI?",
      o: [
        "A diffusion model creating new images from text prompts",
        "A linear regression model predicting house prices",
        "A binary classifier detecting spam emails",
        "A sorting algorithm arranging student marks"
      ],
      a: 0,
      e: "Generative AI models (like LLMs, GANs, and diffusion models) generate new content such as text, images, or audio."
    },
    {
      unit: 0,
      level: "Mixed",
      q: "Which security practice best helps protect AI/ML accounts and admin dashboards from credential stuffing?",
      o: [
        "Multi-Factor Authentication (MFA) combined with strong passwords",
        "Disabling software updates",
        "Using default vendor credentials",
        "Storing API keys in public client code"
      ],
      a: 0,
      e: "MFA adds a second verification factor beyond passwords, significantly reducing unauthorized access risks."
    },

    // Unit 1: Internet of Things
    {
      unit: 1,
      level: "Easy",
      q: "In an IoT system, which component converts physical parameters like temperature or light into electrical signals?",
      o: ["Sensor", "Actuator", "Gateway", "Load balancer"],
      a: 0,
      e: "Sensors detect physical quantities and convert them into measurable electrical or digital signals."
    },
    {
      unit: 1,
      level: "Easy",
      q: "Which device in an IoT ecosystem performs a physical action (such as opening a valve or turning on a motor) based on control signals?",
      o: ["Actuator", "Thermistor", "Photodiode", "Barometer"],
      a: 0,
      e: "Actuators receive control signals and produce physical movement or action in the environment."
    },
    {
      unit: 1,
      level: "Mixed",
      q: "What is the key difference between physical design and logical design of an IoT system?",
      o: [
        "Physical design covers things/devices and protocols, while logical design represents functional blocks and communication models",
        "Physical design only covers cloud storage, while logical design covers soldering",
        "Logical design refers to hardware enclosures only",
        "They are identical terms for PCB layout"
      ],
      a: 0,
      e: "Physical design focuses on hardware devices and protocols, whereas logical design defines abstract functional blocks, communication models, and APIs."
    },
    {
      unit: 1,
      level: "Mixed",
      q: "Which 5G characteristic makes it especially suitable for mission-critical IoT applications like remote surgery and autonomous vehicles?",
      o: [
        "Ultra-low latency and high reliability",
        "High power consumption per bit",
        "Analog voice-only transmission",
        "Maximum 10-meter range"
      ],
      a: 0,
      e: "5G's URLLC (Ultra-Reliable Low-Latency Communication) provides millisecond-level latency needed for real-time critical IoT."
    },
    {
      unit: 1,
      level: "Exam-style (hard)",
      q: "In a Next Generation Network (NGN) architecture, which component handles call control, signaling, and routing decisions?",
      o: ["Media Gateway Controller (MGC)", "Media Gateway (MG)", "Passive Optical Splitter", "Edge Sensor Node"],
      a: 0,
      e: "The Media Gateway Controller (softswitch) manages signaling and call control, instructing the Media Gateway on media streams."
    },
    {
      unit: 1,
      level: "Exam-style (hard)",
      q: "In NGN architecture, what is the primary role of the Media Gateway (MG)?",
      o: [
        "Translating media streams between different network formats (e.g., PSTN TDM to IP packets)",
        "Hosting end-user web browsers",
        "Generating training datasets for neural networks",
        "Issuing SSL certificates to mobile apps"
      ],
      a: 0,
      e: "The Media Gateway converts media formats and transports voice/video packets across heterogeneous networks under MGC control."
    },
    {
      unit: 1,
      level: "Mixed",
      q: "In NGN, which element hosts value-added services and business logic such as VoIP features or messaging?",
      o: ["Application Server", "Physical Actuator", "MAC Layer Switch", "Coaxial Repeater"],
      a: 0,
      e: "The Application Server provides service logic and value-added applications on top of the NGN control and transport layers."
    },
    {
      unit: 1,
      level: "Easy",
      q: "Why is cloud computing commonly integrated with IoT systems?",
      o: [
        "To provide scalable storage, remote analytics, and device management for massive sensor data",
        "To eliminate the need for any network connectivity",
        "To replace physical sensors with spreadsheets",
        "To prevent devices from using IP addresses"
      ],
      a: 0,
      e: "Cloud-based IoT platforms offer elastic storage, compute power for analytics, and centralized management across distributed devices."
    },
    {
      unit: 1,
      level: "Exam-style (hard)",
      q: "Which limitation is a major security and privacy concern in large-scale IoT deployments?",
      o: [
        "Resource-constrained devices often lack strong encryption and timely firmware updates",
        "IoT devices always require fiber-optic cables",
        "Sensors cannot measure analog quantities",
        "Cloud servers cannot store time-series data"
      ],
      a: 0,
      e: "Many low-power IoT nodes have limited CPU/memory, making strong security and over-the-air patching challenging."
    },
    {
      unit: 1,
      level: "Mixed",
      q: "In a typical 4-layer IoT architecture, which layer is responsible for data aggregation, filtering, and transmission over Wi-Fi, Zigbee, or 5G?",
      o: ["Network / Gateway layer", "Application layer", "Presentation layer", "Business layer"],
      a: 0,
      e: "The network/gateway layer aggregates data from perception-layer sensors and routes it securely to processing platforms."
    },

    // Unit 2: Blockchain Technology
    {
      unit: 2,
      level: "Easy",
      q: "Which core property of blockchain ensures that once a transaction is recorded and confirmed, it cannot be altered retroactively?",
      o: ["Immutability", "Centralization", "Volatility", "Compression"],
      a: 0,
      e: "Immutability comes from cryptographic hashing and linking blocks, making tampering practically infeasible."
    },
    {
      unit: 2,
      level: "Easy",
      q: "What is a smart contract in blockchain?",
      o: [
        "Self-executing code stored on the blockchain that runs automatically when predefined conditions are met",
        "A PDF agreement signed with a stylus",
        "A centralized bank database backup",
        "An antivirus utility for crypto wallets"
      ],
      a: 0,
      e: "Smart contracts are deterministic programs deployed on a blockchain that execute automatically when trigger conditions occur."
    },
    {
      unit: 2,
      level: "Mixed",
      q: "Which type of blockchain allows any participant to join, read, write, and validate transactions without permission?",
      o: ["Public blockchain", "Private blockchain", "Consortium blockchain", "Hybrid closed ledger"],
      a: 0,
      e: "Public blockchains (like Bitcoin and Ethereum) are open and permissionless for anyone to participate."
    },
    {
      unit: 2,
      level: "Mixed",
      q: "A group of banks collaborates on a shared ledger where only pre-selected member organizations validate transactions. Which blockchain type is this?",
      o: ["Consortium blockchain", "Public blockchain", "Single-node local file", "Anonymous darknet ledger"],
      a: 0,
      e: "Consortium (federated) blockchains are governed by a group of organizations rather than a single entity or the open public."
    },
    {
      unit: 2,
      level: "Exam-style (hard)",
      q: "How does a hybrid blockchain combine features of public and private blockchains?",
      o: [
        "It keeps sensitive data private within an organization while allowing selective public verification via hashes",
        "It runs without any cryptographic hashing",
        "It requires every user to mine blocks with GPUs only",
        "It stores all data in plain text on social media"
      ],
      a: 0,
      e: "Hybrid blockchains restrict access to confidential transactions while anchoring proofs or selective records on a public ledger for transparency."
    },
    {
      unit: 2,
      level: "Exam-style (hard)",
      q: "In a blockchain block header, what is the purpose of storing the previous block's hash?",
      o: [
        "To cryptographically link blocks in sequence so altering one block invalidates all subsequent blocks",
        "To compress transaction payloads by 90%",
        "To assign IP addresses to miners",
        "To bypass consensus mechanisms"
      ],
      a: 0,
      e: "Linking each block to the hash of its predecessor creates a tamper-evident chain."
    },
    {
      unit: 2,
      level: "Mixed",
      q: "Compared to traditional centralized databases, blockchain systems primarily eliminate:",
      o: [
        "Single point of failure and reliance on a single central intermediary",
        "The need for electricity and networks",
        "All software bugs in applications",
        "The use of digital signatures"
      ],
      a: 0,
      e: "Decentralized ledgers replicate state across nodes, removing single-party control and single points of failure."
    },
    {
      unit: 2,
      level: "Easy",
      q: "Which supply chain problem is blockchain most effective at solving?",
      o: [
        "End-to-end provenance tracking and preventing counterfeit goods",
        "Increasing physical truck speed",
        "Manufacturing raw steel",
        "Replacing barcode scanners with paper logs"
      ],
      a: 0,
      e: "Shared immutable ledgers let every supply chain participant verify product origin and custody."
    },
    {
      unit: 2,
      level: "Exam-style (hard)",
      q: "Which challenge commonly affects public proof-of-work blockchains?",
      o: [
        "High energy consumption and limited transaction throughput (scalability)",
        "Inability to use cryptographic hashes",
        "Requirement of a central government server",
        "Zero transparency of transactions"
      ],
      a: 0,
      e: "Proof-of-Work public chains consume substantial energy and face throughput limits compared to centralized payment networks."
    },
    {
      unit: 2,
      level: "Mixed",
      q: "In healthcare, how can blockchain improve electronic health record (EHR) sharing?",
      o: [
        "By providing patient-controlled consent logs and tamper-proof audit trails across hospitals",
        "By publishing all patient diagnoses publicly without encryption",
        "By deleting medical history after 24 hours",
        "By replacing MRI machines"
      ],
      a: 0,
      e: "Blockchain can store immutable access permissions and audit logs while keeping sensitive medical files encrypted off-chain."
    },

    // Unit 3: Immersive Technology and Sustainable Computing
    {
      unit: 3,
      level: "Easy",
      q: "Which technology overlays digital 3D objects onto the user's real-world view without replacing the physical environment?",
      o: ["Augmented Reality (AR)", "Virtual Reality (VR)", "Quantum Annealing", "Cloud Virtualization"],
      a: 0,
      e: "AR enhances the real world by superimposing digital content onto live physical surroundings."
    },
    {
      unit: 3,
      level: "Easy",
      q: "Which technology completely immerses the user in a simulated digital environment, blocking out the physical world?",
      o: ["Virtual Reality (VR)", "Augmented Reality (AR)", "Haptic Feedback", "Green Computing"],
      a: 0,
      e: "VR uses head-mounted displays to replace the user's physical view with a fully computer-generated environment."
    },
    {
      unit: 3,
      level: "Mixed",
      q: "How does Mixed Reality (MR) differ from basic Augmented Reality (AR)?",
      o: [
        "MR anchors virtual objects to the physical world so they can interact with real surfaces and occlusion",
        "MR has no visual output and only uses audio",
        "MR is another name for 2D web browsing",
        "MR works only in complete darkness"
      ],
      a: 0,
      e: "Mixed Reality blends physical and digital worlds so virtual objects respond to real-world geometry and user interaction."
    },
    {
      unit: 3,
      level: "Mixed",
      q: "What is the role of haptic technology in immersive XR systems?",
      o: [
        "Providing tactile feedback such as vibrations, force, or texture sensations to the user",
        "Increasing screen refresh rate to 240 Hz",
        "Compressing 3D audio files",
        "Reducing data center cooling costs"
      ],
      a: 0,
      e: "Haptics simulate touch and physical resistance, making VR/MR interactions feel realistic."
    },
    {
      unit: 3,
      level: "Easy",
      q: "What does Extended Reality (XR) refer to?",
      o: [
        "An umbrella term encompassing AR, VR, and MR",
        "A specific brand of VR headset",
        "A type of e-waste recycling bin",
        "A quantum logic gate"
      ],
      a: 0,
      e: "XR (Extended Reality) covers the entire spectrum of immersive technologies including AR, VR, and MR."
    },
    {
      unit: 3,
      level: "Mixed",
      q: "Which practice is a core principle of Green Computing?",
      o: [
        "Designing energy-efficient hardware, optimizing data center cooling, and responsible e-waste recycling",
        "Running servers at 100% idle power continuously",
        "Discarding old electronics in regular municipal landfills",
        "Using single-use non-recyclable batteries for servers"
      ],
      a: 0,
      e: "Green computing aims to minimize environmental impact through energy efficiency, virtualization, and proper e-waste management."
    },
    {
      unit: 3,
      level: "Exam-style (hard)",
      q: "Why is proper e-waste management critical in sustainable computing?",
      o: [
        "Discarded electronics contain toxic heavy metals (lead, mercury, cadmium) and recoverable precious materials",
        "E-waste dissolves harmlessly in rainwater within days",
        "Old CPUs automatically turn into fertilizer",
        "Recycling e-waste increases carbon emissions compared to mining new ore"
      ],
      a: 0,
      e: "E-waste contains hazardous substances that pollute soil/water if landfilled, while formal recycling recovers gold, copper, and rare earths."
    },
    {
      unit: 3,
      level: "Easy",
      q: "What is the basic unit of information in a quantum computer?",
      o: ["Qubit", "Byte", "Nibble", "Voxel"],
      a: 0,
      e: "Quantum computers use qubits (quantum bits), which can exist in superposition of 0 and 1."
    },
    {
      unit: 3,
      level: "Exam-style (hard)",
      q: "Which quantum mechanics phenomena allow quantum computers to solve certain optimization and cryptography problems faster than classical computers?",
      o: [
        "Superposition and entanglement",
        "Thermal throttling and clock boosting",
        "Packet switching and NAT",
        "RAID striping and mirroring"
      ],
      a: 0,
      e: "Superposition lets qubits represent combinations of states, and entanglement correlates qubits to explore vast solution spaces."
    },
    {
      unit: 3,
      level: "Mixed",
      q: "Which metric or technique helps data centers improve energy efficiency under green computing?",
      o: [
        "Server virtualization and free-air / liquid cooling to lower PUE (Power Usage Effectiveness)",
        "Disabling sleep states on all workstations",
        "Duplicating identical idle servers without load balancing",
        "Increasing CRT monitor brightness"
      ],
      a: 0,
      e: "Virtualization consolidates workloads onto fewer physical servers, and efficient cooling lowers Power Usage Effectiveness (PUE)."
    },

    // Unit 4: Digital Forensics and Ethical Hacking
    {
      unit: 4,
      level: "Easy",
      q: "What is the primary rule when handling digital evidence at a crime scene?",
      o: [
        "Preserve the original evidence unchanged and work only on a verified forensic copy (bit-stream image)",
        "Boot the suspect's PC and browse recent files directly",
        "Rename all suspicious files before copying",
        "Delete temporary files to save disk space"
      ],
      a: 0,
      e: "Forensic integrity requires never altering original media; investigators image the drive and verify hashes (chain of custody)."
    },
    {
      unit: 4,
      level: "Mixed",
      q: "What does 'Chain of Custody' document in digital forensics?",
      o: [
        "A chronological record of who collected, handled, transferred, and analyzed the evidence",
        "The list of Wi-Fi passwords on a router",
        "The CPU clock speed of the suspect's laptop",
        "The encryption algorithm used by HTTPS"
      ],
      a: 0,
      e: "Chain of custody proves evidence integrity and admissibility in court by tracking every person and step from seizure to presentation."
    },
    {
      unit: 4,
      level: "Exam-style (hard)",
      q: "Which digital forensics process model was introduced at the first Digital Forensic Research Workshop (2001) with phases like Identification, Preservation, Collection, Examination, Analysis, and Presentation?",
      o: ["DFRWS model", "Waterfall SDLC model", "OSI 7-layer model", "CAP theorem"],
      a: 0,
      e: "The DFRWS (Digital Forensic Research Workshop) model established the foundational linear phases of digital forensic investigation."
    },
    {
      unit: 4,
      level: "Exam-style (hard)",
      q: "In the Abstract Digital Forensics Model (ADFM), which phases were added compared to earlier models to improve pre-incident and post-incident readiness?",
      o: [
        "Preparation and Returning Evidence",
        "Mining and Staking",
        "Compilation and Linking",
        "Training and Inference"
      ],
      a: 0,
      e: "ADFM extends DFRWS by explicitly including Preparation before incident response and Returning Evidence afterward."
    },
    {
      unit: 4,
      level: "Easy",
      q: "How are 'White Hat' hackers distinguished from 'Black Hat' hackers?",
      o: [
        "White Hat hackers test systems with explicit authorization to improve security; Black Hat hackers exploit systems maliciously without permission",
        "White Hat hackers only attack banks; Black Hat hackers only fix bugs",
        "White Hat hackers never use Linux tools",
        "There is no legal difference between them"
      ],
      a: 0,
      e: "Authorization and intent define ethical (White Hat) hackers versus malicious (Black Hat) attackers."
    },
    {
      unit: 4,
      level: "Mixed",
      q: "What is a 'zero-day' vulnerability in application hacking?",
      o: [
        "A previously unknown security flaw for which the vendor has not yet released a patch",
        "A password that expires at midnight",
        "A firewall rule blocking port 80",
        "A backup taken on Sunday"
      ],
      a: 0,
      e: "Zero-day vulnerabilities have zero days of vendor awareness/patching, making them high-risk targets."
    },
    {
      unit: 4,
      level: "Exam-style (hard)",
      q: "Which attack involves tricking a Web Application Firewall (WAF) using obfuscated payloads or encoding tricks to reach a vulnerable backend?",
      o: ["WAF bypass", "Firmware downgrade", "OS cold boot", "DNS sinkholing"],
      a: 0,
      e: "WAF bypass techniques manipulate HTTP requests, encodings, or payloads to evade signature-based inspection."
    },
    {
      unit: 4,
      level: "Mixed",
      q: "Which Indian legislation primarily governs electronic commerce, cybercrimes, and digital signatures (amended in 2008)?",
      o: [
        "Information Technology Act, 2000 (IT Act 2000)",
        "Indian Contract Act, 1872",
        "Motor Vehicles Act, 1988",
        "Factories Act, 1948"
      ],
      a: 0,
      e: "The IT Act 2000 (and its 2008 amendment) provides the legal framework for electronic governance and cybercrime offenses in India."
    },
    {
      unit: 4,
      level: "Exam-style (hard)",
      q: "What is the primary focus of India's Digital Personal Data Protection (DPDP) Act, 2023?",
      o: [
        "Regulating the processing of digital personal data with user consent, data fiduciary duties, and breach penalties",
        "Setting 5G spectrum auction prices",
        "Standardizing USB-C charging cables",
        "Regulating physical postal stamps"
      ],
      a: 0,
      e: "The DPDP Act 2023 establishes rights of Data Principals and obligations of Data Fiduciaries for lawful personal data processing."
    },
    {
      unit: 4,
      level: "Mixed",
      q: "What is the goal of India's National Cyber Security Policy (NCSP) 2013 and the CCPWC scheme (2018)?",
      o: [
        "Building a secure cyber ecosystem, protecting critical infrastructure, and strengthening cybercrime investigation capabilities",
        "Banning all cloud computing services",
        "Replacing IPv6 with IPv4",
        "Eliminating biometric authentication"
      ],
      a: 0,
      e: "NCSP 2013 sets the national cyber resilience strategy, while CCPWC (2018) supports cybercrime prevention against women and children and forensic labs."
    }
  ],

  "315301": [
    // Unit 0: Introduction to Management
    {
      unit: 0,
      level: "Easy",
      q: "Who is widely known as the 'Father of Scientific Management'?",
      o: ["F. W. Taylor", "Henri Fayol", "Peter Drucker", "Elton Mayo"],
      a: 0,
      e: "Frederick Winslow Taylor pioneered Scientific Management, emphasizing time-and-motion studies and standardized workflows."
    },
    {
      unit: 0,
      level: "Easy",
      q: "How many general principles of management did Henri Fayol propose?",
      o: ["14 principles", "5 principles", "7 principles", "21 principles"],
      a: 0,
      e: "Henri Fayol formulated 14 Principles of Management, including division of work, unity of command, and scalar chain."
    },
    {
      unit: 0,
      level: "Mixed",
      q: "According to Fayol's principle of 'Unity of Command', an employee should:",
      o: [
        "Receive orders from only one superior",
        "Report to at least three managers simultaneously",
        "Work without any supervision",
        "Rotate departments every hour"
      ],
      a: 0,
      e: "Unity of Command prevents confusion and conflicting instructions by ensuring each subordinate reports to one boss."
    },
    {
      unit: 0,
      level: "Mixed",
      q: "Which level of management directly oversees shop-floor workers, assigns daily tasks, and maintains workplace discipline?",
      o: ["Supervisory / Lower-level management", "Board of Directors", "Chief Executive Officer", "External Auditors"],
      a: 0,
      e: "Supervisory (first-line) managers directly guide workers and execute operational plans."
    },
    {
      unit: 0,
      level: "Easy",
      q: "Which of the following is a core 'Self-Management Skill'?",
      o: [
        "Time management and stress management",
        "Operating a CNC lathe",
        "Drafting corporate tax law",
        "Installing fiber optic cables"
      ],
      a: 0,
      e: "Self-management includes self-awareness, discipline, goal setting, time management, and stress management."
    },
    {
      unit: 0,
      level: "Exam-style (hard)",
      q: "In Indian Knowledge Systems (IKS), ancient texts like Kautilya's Arthashastra emphasize which management concept?",
      o: [
        "Ethical governance, strategic planning, resource stewardship, and accountability of leadership",
        "Complete absence of organizational hierarchy",
        "Purely automated software workflows",
        "Elimination of all trade and taxation"
      ],
      a: 0,
      e: "IKS and Arthashastra highlight structured administration, ethical leadership (Rajadharma), resource management, and accountability."
    },
    {
      unit: 0,
      level: "Mixed",
      q: "Which managerial skill is most essential when two team members disagree over task ownership and deadlines?",
      o: ["Conflict resolution", "Inventory valuation", "CAD drafting", "Data encryption"],
      a: 0,
      e: "Conflict resolution helps supervisors address disagreements constructively and restore team alignment."
    },
    {
      unit: 0,
      level: "Exam-style (hard)",
      q: "Which sequence correctly represents the classic primary functions of management?",
      o: [
        "Planning, Organizing, Staffing, Directing, Controlling",
        "Selling, Buying, Auditing, Advertising, Retiring",
        "Coding, Compiling, Testing, Deploying, Deleting",
        "Controlling, Ignoring, Planning, Resigning"
      ],
      a: 0,
      e: "Management follows Planning -> Organizing -> Staffing -> Directing -> Controlling."
    },
    {
      unit: 0,
      level: "Mixed",
      q: "In F. W. Taylor's Scientific Management, what does 'Mental Revolution' refer to?",
      o: [
        "A complete change in attitude between management and workers from conflict to mutual cooperation",
        "Replacing all human workers with robots",
        "Memorizing 100 formulas daily",
        "Eliminating breaks during shifts"
      ],
      a: 0,
      e: "Taylor advocated a mental revolution where both workers and managers focus on increasing productivity together rather than fighting over surplus."
    },
    {
      unit: 0,
      level: "Easy",
      q: "Giving constructive, specific, and timely feedback to a team member primarily improves:",
      o: ["Employee performance and clarity", "Machine depreciation", "Raw material weight", "Office rent"],
      a: 0,
      e: "Constructive feedback helps employees understand expectations, correct mistakes, and grow."
    },

    // Unit 1: Product, Operations and Project Management
    {
      unit: 1,
      level: "Easy",
      q: "Which creativity technique encourages a group to generate as many ideas as possible without immediate criticism?",
      o: ["Brainstorming", "PERT charting", "Six Sigma auditing", "Cost accounting"],
      a: 0,
      e: "Brainstorming separates idea generation from evaluation to encourage free, creative thinking."
    },
    {
      unit: 1,
      level: "Mixed",
      q: "In Edward de Bono's 'Six Thinking Hats' technique, what does the Black Hat represent?",
      o: [
        "Critical judgment, risks, and potential problems",
        "Purely emotional reactions",
        "Wild creative ideas without limits",
        "Neutral facts and data only"
      ],
      a: 0,
      e: "The Black Hat focuses on caution, risk assessment, and identifying why an idea might fail."
    },
    {
      unit: 1,
      level: "Exam-style (hard)",
      q: "How does 'Reverse Brainstorming' differ from standard brainstorming?",
      o: [
        "Participants brainstorm ways to cause or worsen the problem, then flip those ideas into solutions",
        "Only one person is allowed to speak in silence",
        "Ideas are sorted alphabetically before discussion",
        "It is only used after a product is discontinued"
      ],
      a: 0,
      e: "Reverse brainstorming asks 'How could we make this fail?' to uncover hidden risks and convert them into preventive solutions."
    },
    {
      unit: 1,
      level: "Easy",
      q: "Which Agile Manifesto value prioritizes:",
      o: [
        "Individuals and interactions over processes and tools",
        "Comprehensive documentation over working software",
        "Contract negotiation over customer collaboration",
        "Following a rigid plan over responding to change"
      ],
      a: 0,
      e: "The Agile Manifesto values individuals and interactions, working software, customer collaboration, and responding to change."
    },
    {
      unit: 1,
      level: "Mixed",
      q: "In project management, what are the '4 Ps' of project management?",
      o: [
        "People, Product, Process, Project",
        "Price, Place, Promotion, Packaging",
        "Plan, Print, Post, Pay",
        "Power, Pressure, Speed, Torque"
      ],
      a: 0,
      e: "The 4 Ps of project management (especially software/engineering) are People, Product, Process, and Project."
    },
    {
      unit: 1,
      level: "Exam-style (hard)",
      q: "What is the key difference between PERT and CPM in project scheduling?",
      o: [
        "PERT uses probabilistic (3-time) estimates for uncertain R&D tasks, while CPM uses deterministic time estimates for predictable tasks",
        "PERT cannot find the critical path, while CPM can",
        "CPM is only for marketing events",
        "PERT is a bar chart with no task dependencies"
      ],
      a: 0,
      e: "PERT (Program Evaluation and Review Technique) uses optimistic, most likely, and pessimistic times; CPM (Critical Path Method) uses fixed durations."
    },
    {
      unit: 1,
      level: "Easy",
      q: "A horizontal bar chart showing project tasks plotted against a timeline is called a:",
      o: ["Gantt chart", "Pie chart", "Scatter plot", "Fishbone diagram"],
      a: 0,
      e: "A Gantt chart visually displays task start/end dates, durations, and overlap along a calendar timeline."
    },
    {
      unit: 1,
      level: "Mixed",
      q: "In CPM, what is the 'Critical Path'?",
      o: [
        "The longest sequence of dependent activities that determines the minimum total project duration",
        "The shortest task in the project",
        "Any task with maximum slack/float",
        "The budget approval meeting"
      ],
      a: 0,
      e: "Any delay on a critical path activity directly delays the entire project completion date (zero float)."
    },
    {
      unit: 1,
      level: "Mixed",
      q: "Which creativity method breaks a problem into independent parameters/attributes and combines them in a matrix to discover new product ideas?",
      o: ["Morphological analysis", "Gantt scheduling", "Kaizen blitz", "OSHA inspection"],
      a: 0,
      e: "Morphological analysis systematically explores all combinations of a system's dimensions to spark innovation."
    },
    {
      unit: 1,
      level: "Exam-style (hard)",
      q: "Why is 'Change Management' important during New Product Development (NPD)?",
      o: [
        "It prepares teams, processes, and stakeholders to adopt new workflows smoothly while minimizing resistance",
        "It freezes all product requirements permanently",
        "It eliminates the need for budgeting",
        "It prevents customer feedback from reaching engineers"
      ],
      a: 0,
      e: "Structured change management reduces disruption, aligns stakeholders, and ensures new products or processes are adopted effectively."
    },

    // Unit 2: Management Practices
    {
      unit: 2,
      level: "Easy",
      q: "What does the Japanese management term 'Kaizen' mean?",
      o: ["Continuous improvement", "Zero inventory", "Total automation", "Annual downsizing"],
      a: 0,
      e: "Kaizen means continuous, incremental improvement involving everyone from top management to shop-floor workers."
    },
    {
      unit: 2,
      level: "Mixed",
      q: "In the 5S workplace organization methodology, what are the 5 steps in English?",
      o: [
        "Sort, Set in order, Shine, Standardize, Sustain",
        "Sell, Save, Spend, Share, Stop",
        "Scan, Store, Send, Secure, Sync",
        "Study, Solve, Submit, Score, Succeed"
      ],
      a: 0,
      e: "5S stands for Seiri (Sort), Seiton (Set in order), Seiso (Shine), Seiketsu (Standardize), and Shitsuke (Sustain)."
    },
    {
      unit: 2,
      level: "Exam-style (hard)",
      q: "Six Sigma aims to reduce process defects to approximately how many defects per million opportunities (DPMO)?",
      o: ["3.4 DPMO", "340 DPMO", "3,400 DPMO", "50,000 DPMO"],
      a: 0,
      e: "Six Sigma quality corresponds to 99.99966% defect-free output, or 3.4 defects per million opportunities."
    },
    {
      unit: 2,
      level: "Easy",
      q: "Which visual scheduling system uses cards or boards to signal material movement and limit work-in-progress (WIP)?",
      o: ["Kanban", "ERP", "OSHA", "ISO 14000"],
      a: 0,
      e: "Kanban is a pull-based lean system that visualizes work and limits WIP using signal cards/columns."
    },
    {
      unit: 2,
      level: "Mixed",
      q: "Which ISO standard focuses specifically on Environmental Management Systems (EMS)?",
      o: ["ISO 14000", "ISO 9001", "ISO 27001", "OSHA 2020"],
      a: 0,
      e: "ISO 14000 (including ISO 14001) sets standards for environmental management, whereas ISO 9001 covers Quality Management."
    },
    {
      unit: 2,
      level: "Mixed",
      q: "What is the primary purpose of an ERP (Enterprise Resource Planning) system like SAP or Odoo?",
      o: [
        "Integrating core business processes (finance, HR, inventory, manufacturing) into one shared database",
        "Replacing physical factory machines",
        "Designing 3D video game graphics",
        "Managing personal social media feeds"
      ],
      a: 0,
      e: "ERP unifies departmental data and workflows across an enterprise in real time."
    },
    {
      unit: 2,
      level: "Exam-style (hard)",
      q: "How does Total Productive Maintenance (TPM) differ from traditional reactive maintenance?",
      o: [
        "TPM involves operators in routine autonomous maintenance to achieve zero breakdowns and zero defects",
        "TPM waits until a machine completely fails before inspecting it",
        "TPM only applies to software servers",
        "TPM outsources all cleaning to customers"
      ],
      a: 0,
      e: "TPM empowers equipment operators to perform daily preventive care alongside maintenance teams to maximize OEE."
    },
    {
      unit: 2,
      level: "Easy",
      q: "What is a 'Quality Circle' in an organization?",
      o: [
        "A small group of employees doing similar work who meet voluntarily to identify and solve workplace quality problems",
        "A circular conference table for executives",
        "A quality inspection stamp",
        "A marketing slogan"
      ],
      a: 0,
      e: "Quality Circles engage front-line employees in collaborative problem-solving to improve quality and morale."
    },
    {
      unit: 2,
      level: "Mixed",
      q: "In service marketing and operations, what does 'Servicescape' refer to?",
      o: [
        "The physical environment (layout, lighting, signage, ambiance) where a service is delivered",
        "The salary structure of service engineers",
        "An online cloud backup tool",
        "A legal warranty document"
      ],
      a: 0,
      e: "Servicescape describes the physical surroundings that shape customer perception and employee comfort during service delivery."
    },
    {
      unit: 2,
      level: "Exam-style (hard)",
      q: "Which legislation/standard primarily governs workplace occupational safety, health, and working conditions?",
      o: [
        "OSHA / Occupational Safety, Health and Working Conditions Code (2020)",
        "ISO 9001 Quality Standard",
        "IT Act 2000",
        "Seven P's of Marketing"
      ],
      a: 0,
      e: "OSHA standards and India's OSHWC Code 2020 regulate workplace safety, health, and hazard prevention."
    },

    // Unit 3: Marketing Management
    {
      unit: 3,
      level: "Easy",
      q: "In the 7 P's of Marketing, which three P's were added to the classic 4 P's (Product, Price, Place, Promotion) for services?",
      o: [
        "People, Process, Physical Evidence",
        "Planning, Profit, Patent",
        "Power, Speed, Performance",
        "Purchase, Pack, Post"
      ],
      a: 0,
      e: "Services marketing expands the 4 P's to 7 P's by adding People, Process, and Physical Evidence."
    },
    {
      unit: 3,
      level: "Easy",
      q: "In marketing concepts, when a human 'need' is shaped by culture and individual personality, it becomes a:",
      o: ["Want", "Demand", "Supply", "Monopoly"],
      a: 0,
      e: "Needs are basic human requirements; wants are needs directed toward specific objects shaped by culture; demands are wants backed by buying power."
    },
    {
      unit: 3,
      level: "Mixed",
      q: "When does a customer's 'want' turn into an actual 'demand'?",
      o: [
        "When it is backed by the ability and willingness to pay",
        "When a product is advertised on TV",
        "When the factory runs out of stock",
        "When a competitor lowers its price"
      ],
      a: 0,
      e: "Demand = Want + Purchasing Power (ability and willingness to buy)."
    },
    {
      unit: 3,
      level: "Mixed",
      q: "What is the main objective of Customer Relationship Management (CRM)?",
      o: [
        "Building long-term customer loyalty, satisfaction, and retention through organized interaction data",
        "Minimizing product warranty coverage",
        "Replacing all sales staff with billboards",
        "Increasing shipping delays"
      ],
      a: 0,
      e: "CRM systems and strategies help businesses track customer interactions, personalize service, and improve retention."
    },
    {
      unit: 3,
      level: "Easy",
      q: "Which is a major advantage of Digital Marketing over Traditional Marketing?",
      o: [
        "Real-time performance analytics, precise audience targeting, and two-way interaction",
        "Zero internet requirement",
        "Inability to measure clicks or conversions",
        "Higher minimum cost for small businesses"
      ],
      a: 0,
      e: "Digital marketing offers measurable ROI, targeted demographics, and interactive engagement."
    },
    {
      unit: 3,
      level: "Exam-style (hard)",
      q: "In Event Management, what is the purpose of a 'Crisis Management Plan'?",
      o: [
        "To prepare rapid, coordinated responses for emergencies (power failure, crowd safety, weather, PR issues) during an event",
        "To increase ticket prices after an event ends",
        "To design invitation cards",
        "To skip venue safety permits"
      ],
      a: 0,
      e: "Event crisis management ensures safety, continuity, and reputation protection when unexpected disruptions occur."
    },
    {
      unit: 3,
      level: "Mixed",
      q: "A college tech fest, a corporate product launch, and an industry trade expo are examples of:",
      o: ["Different types of managed events", "ERP modules", "Six Sigma belts", "Supply chain bottlenecks"],
      a: 0,
      e: "Events are categorized into educational/cultural, corporate/promotional, trade/exhibition, and social events."
    },
    {
      unit: 3,
      level: "Exam-style (hard)",
      q: "Which element of the 7 P's is demonstrated by a hospital's clean reception, clear signage, and doctor's lab coat?",
      o: ["Physical Evidence", "Price", "Place", "Promotion"],
      a: 0,
      e: "Physical Evidence provides tangible cues that help customers evaluate an intangible service."
    },
    {
      unit: 3,
      level: "Mixed",
      q: "Which channel belongs to Traditional Marketing rather than Digital Marketing?",
      o: ["Print newspapers and roadside billboards", "Search Engine Optimization (SEO)", "Email automation", "Social media influencer reels"],
      a: 0,
      e: "Print media, TV, radio, and outdoor hoardings are traditional outbound channels."
    },
    {
      unit: 3,
      level: "Easy",
      q: "In the marketing mix, 'Place' refers to:",
      o: [
        "Distribution channels and locations that make the product available to customers",
        "The manufacturing cost of raw materials",
        "The discount coupon code",
        "The employee dress code"
      ],
      a: 0,
      e: "Place covers distribution, logistics, warehousing, and retail/online availability."
    },

    // Unit 4: Supply Chain and Human Resource Management
    {
      unit: 4,
      level: "Easy",
      q: "What is the primary goal of Supply Chain Management (SCM)?",
      o: [
        "Coordinating the flow of materials, information, and finances from suppliers to end customers efficiently",
        "Maximizing warehouse damage",
        "Eliminating all suppliers",
        "Reducing product quality to save paper"
      ],
      a: 0,
      e: "SCM optimizes procurement, production, inventory, and logistics to deliver value to the customer at minimal cost."
    },
    {
      unit: 4,
      level: "Mixed",
      q: "How does Information Technology (IT) enhance modern supply chains?",
      o: [
        "Real-time inventory visibility, barcode/RFID tracking, demand forecasting, and faster order processing",
        "By slowing down communication between vendors",
        "By removing all digital invoices",
        "By preventing automated reordering"
      ],
      a: 0,
      e: "IT tools (ERP, RFID, EDI, analytics) provide end-to-end visibility and reduce the bullwhip effect."
    },
    {
      unit: 4,
      level: "Easy",
      q: "In Human Resource Management (HRM), what is the difference between 'Recruitment' and 'Selection'?",
      o: [
        "Recruitment attracts a pool of applicants (positive), while Selection screens and chooses the best candidate (negative/filtering)",
        "Selection happens before job posting",
        "Recruitment means firing employees",
        "Both terms mean employee payroll"
      ],
      a: 0,
      e: "Recruitment encourages qualified candidates to apply; selection evaluates and filters them to hire the best fit."
    },
    {
      unit: 4,
      level: "Mixed",
      q: "Which HRM function focuses on improving an employee's job-specific skills and knowledge for their current role?",
      o: ["Training", "Termination", "Logistics", "Procurement"],
      a: 0,
      e: "Training equips employees with practical skills needed to perform their current job effectively."
    },
    {
      unit: 4,
      level: "Exam-style (hard)",
      q: "Which leadership style involves consulting team members and encouraging participation before making a final decision?",
      o: ["Democratic / Participative leadership", "Autocratic leadership", "Laissez-faire abdication", "Coercive micromanagement"],
      a: 0,
      e: "Democratic leaders involve the team in decision-making, boosting morale, ownership, and idea quality."
    },
    {
      unit: 4,
      level: "Mixed",
      q: "When is an 'Autocratic' leadership style most appropriate?",
      o: [
        "During urgent safety emergencies or crises requiring immediate, decisive action",
        "During open-ended creative brainstorming",
        "When leading senior research scientists on long-term exploration",
        "When the leader has zero domain knowledge"
      ],
      a: 0,
      e: "Autocratic leadership enables fast command-and-control decisions in emergencies where there is no time for consensus."
    },
    {
      unit: 4,
      level: "Easy",
      q: "Which quality is essential for a successful supervisor or team leader?",
      o: [
        "Clear communication, fairness, empathy, and technical competence",
        "Blaming juniors for every mistake",
        "Withholding project goals from the team",
        "Avoiding all feedback"
      ],
      a: 0,
      e: "Effective supervisors communicate clearly, support their team, act fairly, and lead by example."
    },
    {
      unit: 4,
      level: "Exam-style (hard)",
      q: "In a Laissez-Faire (free-rein) leadership style, how does the leader operate?",
      o: [
        "Gives highly skilled team members maximum autonomy to make decisions with minimal interference",
        "Controls every keystroke and minute of the workday",
        "Punishes anyone who suggests an idea",
        "Refuses to hire any skilled staff"
      ],
      a: 0,
      e: "Laissez-faire leadership delegates authority to experienced, self-motivated specialists."
    },
    {
      unit: 4,
      level: "Mixed",
      q: "Which component of logistics deals specifically with storing raw materials and finished goods until needed?",
      o: ["Warehousing and inventory management", "Recruitment", "Event promotion", "Adversarial testing"],
      a: 0,
      e: "Warehousing and inventory management ensure goods are stored safely and available when demanded."
    },
    {
      unit: 4,
      level: "Exam-style (hard)",
      q: "Which statement best reflects a core principle of Human Resource Management?",
      o: [
        "Treating employees as valuable human capital whose growth aligns with organizational goals",
        "Viewing workers strictly as replaceable costs with no training needs",
        "Ignoring workplace safety to cut costs",
        "Eliminating performance appraisals completely"
      ],
      a: 0,
      e: "Modern HRM aligns employee development, motivation, and welfare with long-term organizational success."
    }
  ]
};

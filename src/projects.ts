import { practicalProjects } from './practical-projects.ts';

export interface ProjectSource {
  name: string;
  author: string;
  url?: string;
  license: string;
  files: string[];
  documentation?: string;
  branch?: string;
  note?: string;
}

export interface ProjectImage {
  src: string;
  alt: string;
  classification: 'Real project evidence' | 'Illustrative technical imagery' | 'AI-generated concept imagery' | 'Reference material';
  credit?: string;
  fit?: 'contain' | 'cover';
  position?: string;
  caption?: string;
  category?: string;
  sourceUrl?: string;
  license?: string;
  fullResolution?: string;
}

export type PresentationPhase = 'overview' | 'design' | 'architecture' | 'testing' | 'results';

export interface Project {
  id?: string;
  serviceId?: string;
  displayOrder?: number;
  enabled?: boolean;
  implementationStatus?: string;
  sources?: ProjectSource[];
  modifications?: string[];
  components?: string[];
  features?: string[];
  presentationFrames?: {
    id: string;
    title?: string;
    description?: string;
    image: ProjectImage;
    durationMs?: number;
    layout?: 'single' | 'split-wide';
    homepageOrder?: number;
    homepageServiceId?: string;
    technologies?: string[];
  }[];
  slug: string;
  title: string;
  category: string;
  summary: string;
  description: string;
  objective?: string;
  status: 'Completed' | 'Prototype' | 'Concept' | 'In Progress';
  featured: boolean;
  coverImage: ProjectImage;
  technologies: string[];
  responsibilities: string[];
  requirements: string[];
  hardwareArchitecture: string;
  firmwareArchitecture: string;
  challenges?: string;
  implementation: string;
  testing: string;
  results?: string;
  deliverables: string[];
  gallery: ProjectImage[];
  presentationMedia?: Partial<Record<PresentationPhase, ProjectImage>>;
  evidenceLevel: 'Verified implementation' | 'Partial implementation' | 'Illustrative concept' | 'Upstream reference material';
  additionalCategories?: string[];
  relatedProjects: string[];
  architecture: string[];
  specifications?: [string, string][];
  snippets?: { language: string; code: string }[];
  documents?: { title: string; href: string }[];
  videos?: { title: string; src: string; captions?: string }[];
  github?: string;
}

type Concept = Omit<Project, 'status' | 'featured' | 'coverImage' | 'results' | 'gallery' | 'evidenceLevel'>;
function concept(input: Concept, image: string | ProjectImage, caption = input.title): Project {
  return {
    ...input,
    status: 'Concept',
    evidenceLevel: 'Illustrative concept',
    featured: true,
    coverImage: typeof image === 'string' ? {
      src: '/images/projects/' + input.slug + '/' + image,
      alt: caption,
      caption,
      classification: 'Illustrative technical imagery',
      fit: 'contain',
    } : image,
    results: 'This entry describes a proposed system. Implementation and validation results have yet to be supplied.',
    gallery: [],
  };
}

export const conceptProjects = [
  concept({
    slug:'intelligent-iot-monitoring-system', title:'Intelligent IoT Monitoring System', category:'IoT Devices',
    summary:'Explore how distributed sensors could report conditions when connectivity varies.',
    description:'A monitoring node concept for sampling environmental conditions and publishing readings to an existing monitoring service.',
    technologies:['ESP32','MQTT','Wi-Fi'],
    responsibilities:['Define the device and telemetry interface','Plan a representative bench setup'],
    requirements:['Time-stamped sensor readings','Defined retry and offline behavior','Configurable reporting interval'],
    hardwareArchitecture:'An ESP32 development board would connect to a digital environmental sensor and regulated supply.',
    firmwareArchitecture:'Separate scheduled sampling from the MQTT connection state machine so network retries cannot block sampling.',
    challenges:'Decide which readings to retain when the offline buffer fills and how to distinguish delayed readings from live data.',
    implementation:'Publish readings and device state to separate MQTT topics. Define reconnect and backlog behavior before integration.',
    testing:'Proposed checks include network interruption, broker restart, sensor disconnection and duplicate handling.',
    deliverables:['Topic and payload specification','Device bring-up notes','Connectivity test plan'],
    architecture:['Environmental sensor','ESP32 node','MQTT broker','Monitoring service'],
    relatedProjects:['custom-embedded-controller','portable-power-management-system'],
  }, 'dashboard-concept.png', 'Illustrative dashboard with example telemetry values'),
  concept({
    slug:'custom-embedded-controller', title:'Custom Embedded Controller', category:'Embedded Systems', additionalCategories:['Firmware'],
    summary:'Outline a dedicated controller for predictable sensing and actuator behavior.',
    description:'A controller concept that combines local inputs, outputs and diagnostics for a device with defined operating states.',
    technologies:['Microcontroller','Embedded C','UART'],
    responsibilities:['Define I/O and control states','Plan peripheral bring-up'],
    requirements:['Documented startup and fault states','Deterministic input sampling','Local status reporting'],
    hardwareArchitecture:'A microcontroller board would connect to conditioned inputs, an output driver stage and a debug interface.',
    firmwareArchitecture:'Drivers expose input and output states to a control loop. Diagnostic reporting runs separately from output updates.',
    challenges:'Define how debounced inputs, startup transients and faults should affect outputs.',
    implementation:'Prototype the control states and instrument transitions through a serial diagnostic interface.',
    testing:'Proposed checks include input transitions, repeated resets and simulated peripheral faults.',
    deliverables:['I/O map','State transition table','Firmware build and bench test plan'],
    architecture:['Field inputs','Input conditioning','Microcontroller','Output drivers'],
    relatedProjects:['pcb-electronics-development','industrial-automation-system'],
    documents:[
      {title:'STM32 bootloader source for the startup reference', href:'https://github.com/akospasztor/stm32-bootloader/blob/master/bootloader/source/main.c'},
      {title:'Apache 2.0 license for the reference source', href:'/images/projects/firmware/stm32-bootloader/LICENSE.txt'},
    ],
  }, {
    src:'/images/projects/firmware/stm32-bootloader/vscode-bootloader.webp',
    alt:'Akos Pasztor’s STM32 bootloader command dispatch code',
    caption:'Upstream STM32 bootloader command dispatch, included as a startup design reference',
    category:'Firmware IDE screenshot',
    classification:'Reference material',
    credit:'Akos Pasztor',
    license:'Apache-2.0',
    sourceUrl:'https://github.com/akospasztor/stm32-bootloader/blob/master/bootloader/source/main.c',
    fit:'contain',
  }),
  concept({
    slug:'pcb-electronics-development', title:'PCB & Electronics Development', category:'PCB & Electronics',
    summary:'Plan a custom board that consolidates prototype wiring into documented interfaces.',
    description:'A board design concept focused on connector placement, controlled power paths and accessible test points.',
    technologies:['Schematic Design','PCB Layout','DFM'],
    responsibilities:['Define interfaces and board constraints','Plan design reviews and manufacturing handover'],
    requirements:['Accessible debug and power test points','Mechanical fit','Available components with practical footprints'],
    hardwareArchitecture:'Power input, regulation, controller, connectors and test points would occupy dedicated areas of the board.',
    firmwareArchitecture:'A bring-up build would exercise critical I/O and report board identification over the debug interface.',
    challenges:'Balance enclosure constraints, routing, assembly access and component availability.',
    implementation:'Review schematic and footprints before layout. Check connector placement with the intended enclosure.',
    testing:'Proposed checks include unpowered continuity, current-limited power-up and interface loopback.',
    deliverables:['Schematic and board layout','Bill of materials','Fabrication package and bring-up checklist'],
    architecture:['Power entry','Regulation','Controller and interfaces','Test access'],
    relatedProjects:['custom-embedded-controller','portable-power-management-system'],
  }, 'routing-concept.png', 'Illustrative signal routing and test-point placement'),
  concept({
    slug:'industrial-automation-system', title:'Industrial Automation System', category:'Industrial Automation',
    summary:'Define a PLC sequence with observable machine states and actionable diagnostics.',
    description:'A control system concept for coordinating machine inputs and outputs and surfacing sequence faults to operators.',
    technologies:['PLC','Digital I/O','Machine Diagnostics'],
    responsibilities:['Map I/O and machine states','Define behavior for faults and operator reset'],
    requirements:['Explicit normal and fault transitions','Readable operator status','Defined manual and automatic modes'],
    hardwareArchitecture:'DIN-rail PLC I/O would interface with field sensors, actuator circuits and an operator panel.',
    firmwareArchitecture:'PLC logic would separate input conditioning, sequence state, output mapping and diagnostics.',
    challenges:'Document timing dependencies and how an interrupted cycle can recover.',
    implementation:'Use a simulated I/O map to exercise sequences before planning field integration.',
    testing:'Proposed checks cover missed sensor transitions, incomplete cycles and restart behavior.',
    deliverables:['I/O list and sequence chart','Control program outline','Functional test matrix'],
    architecture:['Field sensors','PLC inputs','Sequence logic','Outputs and status'],
    relatedProjects:['custom-embedded-controller'],
  }, 'plc-sequence-concept.png', 'Illustrative PLC ladder sequence and operator states'),
  concept({
    slug:'portable-power-management-system', title:'Portable Power Management System', category:'Power Electronics',
    summary:'Explore a battery and DC distribution architecture for a portable electronic device.',
    description:'A device power concept that defines charging, distribution and protection based on the expected load profile.',
    technologies:['Battery Integration','DC Power','Protection'],
    responsibilities:['Document sources and loads','Define operating modes and validation needs'],
    requirements:['Known load peaks','Defined charging and low-battery behavior','Documented protection and operating limits'],
    hardwareArchitecture:'A protected battery and charger would feed regulated rails and monitored load paths.',
    firmwareArchitecture:'Device firmware would read power status and enter an agreed low-power or shutdown state when needed.',
    challenges:'Account for peak current, thermal limits and startup behavior as the supply conditions change.',
    implementation:'Build a load budget and review charger and regulator choices against representative device states.',
    testing:'Proposed checks cover startup, peak loading, charger transitions and low-battery handling.',
    deliverables:['Power block diagram','Load budget','Integration and validation plan'],
    architecture:['Battery and charger','Protection','DC regulation','Device loads'],
    relatedProjects:['pcb-electronics-development','intelligent-iot-monitoring-system'],
  }, 'power-transition-concept.png', 'Illustrative power path and example voltage response'),
];

export const projects = practicalProjects.filter(project => project.enabled !== false)
  .sort((first, second) => (first.displayOrder ?? Infinity) - (second.displayOrder ?? Infinity));

export const allProjects = [...projects, ...conceptProjects];

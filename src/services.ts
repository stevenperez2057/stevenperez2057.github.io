interface Service {
  slug: string;
  title: string;
  category: string;
  icon: string;
  summary: string;
  problems: string[];
  capabilities: string[];
  technologies: string[];
  uses: string[];
  requirements: string[];
  approach: string;
  deliverables: string[];
  faq: [string, string][];
}

export const services: Service[] = [
  {
    slug:'embedded-systems', title:'Embedded Systems Development', category:'Embedded Systems', icon:'chip',
    summary:'Design and integrate microcontroller-based devices with sensors, actuators and prototype hardware.',
    problems:['Select a controller around real I/O and timing needs','Integrate peripherals with a consistent device architecture'],
    capabilities:['Microcontroller architecture','Peripheral interfaces','Hardware and firmware integration'],
    technologies:['Microcontrollers','Sensor interfaces','Digital I/O'],
    requirements:['Intended device behavior and operating states','Sensor, actuator and communication interfaces','Power, size and timing constraints'],
    uses:['Sensor nodes','Dedicated device controllers','Functional proof-of-concept devices'],
    approach:'Map signals and operating states, define the interfaces, then bring up and test each subsystem on the bench.',
    deliverables:['System block diagram and interface map','Agreed prototype firmware and integration notes'],
    faq:[['Can I start with an existing evaluation board?','Yes. Share the board, attached peripherals and target functions for an assessment.']],
  },
  {
    slug:'firmware-development', title:'Firmware Development', category:'Firmware', icon:'code',
    summary:'Develop maintainable device software for control, connectivity and peripheral integration.',
    problems:['Bring up an unfamiliar peripheral','Diagnose intermittent behavior or resource bottlenecks'],
    capabilities:['Embedded C/C++ and RTOS task design','Device drivers and serial protocols','Debugging, diagnostics and firmware optimization'],
    technologies:['Embedded C','Device Drivers','UART'],
    requirements:['Target controller and build environment','Existing source or peripheral documentation','Expected timing and error behavior'],
    uses:['Board bring-up','Protocol integration','Firmware refactoring'],
    approach:'Establish a reproducible build, isolate device interfaces and define bench checks for timing, errors and recovery.',
    deliverables:['Agreed source code and build instructions','Interface notes and validation checklist'],
    faq:[['Can you assess an existing codebase?','Yes. Share the target hardware, build tooling and a description of the behavior you want to address.']],
  },
  {
    slug:'pcb-electronics', title:'PCB & Electronics Design', category:'PCB & Electronics', icon:'board',
    summary:'Turn electrical requirements into a board design that can be reviewed, assembled and brought up.',
    problems:['Consolidate modules into a board','Plan power, connectors and test access early'],
    capabilities:['Circuit schematics and component selection','PCB routing, 3D review and test access','Fabrication documentation and board bring-up'],
    technologies:['Schematic Design','PCB Routing','DFM'],
    requirements:['Connector and enclosure constraints','Supply rails and expected loads','Fabrication and assembly preferences'],
    uses:['Interface boards','Custom controller boards','Prototype board revisions'],
    approach:'Agree on electrical and mechanical constraints, review the schematic and layout, and prepare a bring-up checklist.',
    deliverables:['Schematic, layout and bill of materials','Fabrication and assembly files where scoped'],
    faq:[['Can you work from an existing schematic?','Yes. Share editable source files and describe the changes and manufacturing constraints.']],
  },
  {
    slug:'iot-development', title:'IoT & Connected Devices', category:'IoT', icon:'wifi',
    summary:'Connect device data and sensor readings to the systems that need them.',
    problems:['Collect data from distributed sensors','Plan predictable behavior when network access drops'],
    capabilities:['ESP32 and wireless sensor integration','Wi-Fi, Bluetooth and MQTT telemetry','Cloud, mobile and monitoring interfaces'],
    technologies:['ESP32','MQTT','Wi-Fi'],
    requirements:['Sensors, reporting interval and expected coverage','Connectivity and backend requirements','Offline operation and provisioning needs'],
    uses:['Remote monitoring','Wireless sensor nodes','Device telemetry prototypes'],
    approach:'Define the data contract and update cadence, then test connection setup, timeouts and recovery on representative hardware.',
    deliverables:['Device firmware and integration guide','Message schema and connectivity test plan'],
    faq:[['Can I use my existing MQTT broker?','Share its authentication, topic and payload requirements so compatibility can be assessed.']],
  },
  {
    slug:'industrial-automation', title:'Industrial Automation & PLC', category:'Industrial Automation', icon:'automation',
    summary:'Develop control and diagnostic logic for defined machine sequences and I/O.',
    problems:['Document a control sequence','Make faults and interlocks visible to operators'],
    capabilities:['PLC ladder logic and machine I/O','Motor and sensor integration','HMI, SCADA and machine diagnostics'],
    technologies:['PLC','Ladder Logic','HMI'],
    requirements:['PLC platform and field I/O list','Sequence, fault and operator requirements','Commissioning constraints and acceptance tests'],
    uses:['Machine sequencing','Process monitoring','Test benches'],
    approach:'Review I/O and operating states, document fault behavior and validate sequences before commissioning.',
    deliverables:['Agreed control logic and I/O list','Sequence description and functional test cases'],
    faq:[['What information helps scope an automation project?','Share the PLC platform, current I/O, desired sequences and commissioning constraints.']],
  },
  {
    slug:'power-electronics', title:'Power Electronics & Integration', category:'Power Electronics', icon:'power',
    summary:'Plan and integrate DC power, battery and charging subsystems around device requirements.',
    problems:['Size power paths to expected loads','Define low-battery, charging and protection behavior'],
    capabilities:['Battery management and charging architecture','Power converters, inverter integration and protection','Load simulation and waveform review'],
    technologies:['Battery Management','DC Conversion','Power Validation'],
    requirements:['Battery, supply and charger constraints','Steady-state and peak loads','Thermal, enclosure and operating limits'],
    uses:['Portable devices','DC distribution assemblies','Battery-powered prototypes'],
    approach:'Map sources and loads, review protection and charging constraints, and plan bench checks against the agreed operating envelope.',
    deliverables:['Power architecture and load budget','Integration notes and validation plan'],
    faq:[['What do I need to provide for an assessment?','Share the supply, battery details, expected load profile, enclosure constraints and operating conditions.']],
  },
];

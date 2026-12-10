import type { Project, ProjectImage, ProjectSource } from './projects';
import { services } from './services.ts';

type Entry = {
  slug: string;
  path: string;
  title: string;
  summary: string;
  objective: string;
  technologies: string[];
  components: string[];
  features: string[];
  architecture: string[];
  specifications: [string, string][];
  hardware: string;
  software: string;
  implementation: string;
  testing: string;
  sources: ProjectSource[];
  order?: number;
  enabled?: boolean;
  implementationStatus?: NonNullable<Project['implementationStatus']>;
  evidenceLevel?: Project['evidenceLevel'];
  results?: string;
  media?: [name: string, alt: string, credit: string | undefined, classification?: ProjectImage['classification']][];
  mediaLicense?: string;
  illustrations?: [string, string][];
  presentation?: { id: string; imageName: string; title?: string; description?: string; durationMs?: number }[];
  videos?: Project['videos'];
  documents?: Project['documents'];
  modifications?: string[];
};

function source(name: string, author: string, repository: string | undefined, license: string,
  files: string[], note?: string, documentation?: string): ProjectSource {
  return {
    name, author, url: repository ? 'https://github.com/' + repository : undefined,
    license, files, note, documentation: documentation ?? (repository ? 'https://github.com/' + repository + '#readme' : undefined),
  };
}

const entries: Entry[] = [
  {
    slug:'ultrasonic-parking-assistance-system', path:'embedded/parking-sensor', title:'Ultrasonic Parking Assistance System',
    summary:'Measure obstacle distance and show visual and audible parking warnings.',
    objective:'Define a parking-assistance prototype with configurable warning bands and a clear invalid-reading state.',
    technologies:['Arduino','C++','HC-SR04','OLED','GPIO'], components:['Arduino Mega','HC-SR04 ultrasonic module','SSD1306 OLED','Buzzer'],
    features:['Live distance readings','Obstacle detection','OLED feedback','Configurable warning thresholds'],
    architecture:['Ultrasonic pulse','Echo timing','Threshold logic','OLED and buzzer'],
    specifications:[['Sensor in portfolio brief','HC-SR04'],['Outputs','OLED indication and audible warning']],
    hardware:'The Arduino would timestamp the sensor echo, drive the OLED and control a buzzer.',
    software:'Convert echo time to distance, smooth valid samples and use warning bands to pick a buzzer cadence.',
    implementation:'The upstream sketch is a reference for OLED feedback and front/rear alerts. It uses JSN-SR04T sensors; the HC-SR04 variant is a proposed adaptation.',
    testing:'Check blind zones, missing echoes, threshold boundaries and warning reset.',
    sources:[source('Arduino Mega Parking Sensor System','MadeInSlo','MadeInSlo/Arduino-parking-sensor','No license confirmed',['parking_sensor.ino','docs/','README.md'],'The upstream sensor differs from the HC-SR04 in this brief. Upstream photos were not copied.')],
  },
  {
    slug:'automatic-plant-watering-system', path:'embedded/plant-watering', title:'Automatic Plant Watering System',
    summary:'Monitor soil moisture, show status on an LCD and control a water pump.',
    objective:'Keep irrigation predictable around moisture thresholds and provide clear pump status.',
    technologies:['Arduino','C++','Soil moisture sensor','LCD','Water pump'], components:['Arduino','Soil moisture probe','LCD','Pump and driver'],
    features:['Moisture monitoring','Automatic pump control','Configurable thresholds','Status display'],
    architecture:['Moisture probe','Threshold control','Pump driver','LCD status'],
    specifications:[['Control input','Soil moisture reading'],['Outputs','Pump command and LCD status']],
    hardware:'A probe supplies the moisture signal, and a driver interfaces the controller with the pump.',
    software:'Sample and display moisture, then apply configurable thresholds before switching the pump.',
    implementation:'Review the licensed Arduino sketch and wiring reference before adapting calibration and pump timing.',
    testing:'Check dry and wet calibration, threshold hysteresis, pump timeout and sensor disconnect behavior.',
    sources:[source('Arduino Smart Plant Watering System Integration','Emeka Chijioke','NextGen-Engineers/arduino-smart-plant-watering-system-integration','MIT',['firmware/smart_plant_watering_system_controller.ino','documentation/','images/'])],
    media:[['prototype.webp','Original author’s assembled plant watering prototype','Emeka Chijioke'],['schematic.webp','Original author’s watering system wiring diagram','Emeka Chijioke'],['lcd.webp','Original author’s LCD status display','Emeka Chijioke']],
    mediaLicense:'LICENSE.txt',
  },
  {
    slug:'stm32-real-time-task-controller', path:'firmware/stm32-rtos', title:'STM32 Real-Time Task Controller',
    summary:'Coordinate peripheral control and serial diagnostics with FreeRTOS tasks.',
    objective:'Keep sensor polling, actuator work and diagnostic output independently schedulable.',
    technologies:['STM32','Embedded C','FreeRTOS','UART','STM32CubeIDE'], components:['STM32 NUCLEO-F446RE','SG90 servo','UART interface','FreeRTOS queues'],
    features:['Task scheduling','Inter-task messages','Sensor polling','Serial diagnostics'],
    architecture:['Sensor task','FreeRTOS queue','Actuator task','UART diagnostics'],
    specifications:[['Reference target','STM32 NUCLEO-F446RE'],['Task communication','Queue and UART mutex']],
    hardware:'An STM32 Nucleo board interfaces with the actuator and exposes UART diagnostics.',
    software:'Separate scheduled work into tasks and pass sensor updates through a queue. Serialize UART access.',
    implementation:'The upstream main and task source files were reviewed. The editor visual summarizes the task pattern with illustrative pseudocode.',
    testing:'Exercise queue pressure, scheduling conflicts and serial responsiveness before timing validation.',
    sources:[source('RTOS Task Scheduler on STM32 with FreeRTOS','Elvis Amaya','elvisamaya/RTOS-Task-Scheduler','No repository-wide license confirmed',['Core/Src/main.c','Core/Src/app_tasks.c','README.md'])],
  },
  {
    slug:'pid-temperature-control-firmware', path:'firmware/pid-controller', title:'PID Temperature Control Firmware',
    summary:'Adjust fan speed with a temperature feedback loop and PWM output.',
    objective:'Define a periodic PID loop that responds to temperature error and exposes diagnostic values.',
    technologies:['Arduino','C++','PID','PWM','TMP36'], components:['Arduino Uno','TMP36 sensor','Setpoint potentiometer','Fan and driver'],
    features:['Sensor acquisition','PID calculation','PWM control','Serial monitoring'],
    architecture:['TMP36 reading','Temperature error','PID calculation','PWM output'],
    specifications:[['Sensor','TMP36 analog temperature sensor'],['Command','PWM duty cycle']],
    hardware:'The ADC reads the TMP36 and setpoint potentiometer. A motor driver receives the PWM command.',
    software:'Sample on a fixed cadence, constrain controller output and report temperature, setpoint and duty cycle.',
    implementation:'The Arduino reference sketch was reviewed. The editor and control-flow media illustrate the proposed algorithm.',
    testing:'Check ADC conversion, output limits, sensor faults, setpoint steps and integral saturation.',
    sources:[source('ArduinoPIDMotortemperaturecontrol','Yusuf Solomon Badasz','Badaszz/ArduinoPIDMotortemperaturecontrol','MIT stated in README',['motor temperature PID control.ino','Motor PID temperature control.pdf','README.md'])],
  },
  {
    slug:'led-sequencer-circuit-board', path:'pcb/led-sequencer', title:'LED Sequencer Circuit Board',
    summary:'Clock a decade counter from a timer to drive sequential LED outputs.',
    objective:'Document an NE555 and CD4017 design suitable for schematic review and PCB layout.',
    technologies:['KiCad','NE555','CD4017','PCB design'], components:['NE555 timer','CD4017 decade counter','LEDs','Timing and current-limit passives'],
    features:['Schematic design','Component selection','PCB routing','Fabrication preparation'],
    architecture:['RC timing','NE555 clock','CD4017 counter','LED outputs'],
    specifications:[['Clock topology','NE555 astable'],['Sequence','CD4017 decoded outputs']],
    hardware:'The timer clocks the decade counter. Each decoded output drives an LED through a current-limiting resistor.',
    software:'The sequence is implemented in discrete logic; the design workflow uses KiCad.',
    implementation:'The KiCad brief is documented independently. The licensed educational reference uses a 74HC4017-family counter instead.',
    testing:'Check supply continuity, clock stability, reset behavior and sequence order before fabrication claims.',
    sources:[source('LED Chaser PCB','rmahil7','rmahil7/LED_Chaser','MIT stated in README',['README.md'],'Related 74HC4017 implementation.'),source('LED Chaser PCB (555 Timer + CD4017)','Luis Morales Jr','luis-morales-jr/LED-chaser-PCB','No license confirmed',['README.md'],'KiCad and CD4017 design notes; source board files and completed measurements were not established.')],
  },
  {
    slug:'usb-to-uart-communication-board', path:'pcb/usb-uart', title:'USB-to-UART Communication Board',
    summary:'Bridge a host USB connection to a compact UART interface.',
    objective:'Review a CP2104 layout and define accessible serial and status connections.',
    technologies:['CP2104','EagleCAD','USB','UART'], components:['CP2104 bridge','USB connector','UART header','Status indicators'],
    features:['USB enumeration','Serial conversion','Status indication','Peripheral connectivity'],
    architecture:['USB host','CP2104 bridge','UART header','Embedded target'],
    specifications:[['Bridge','CP2104'],['Source CAD','EagleCAD schematic and board']],
    hardware:'The bridge connects USB data to a UART header. Power, logic levels and indicator connections need review.',
    software:'The host serial driver exposes a port for a terminal or embedded-device console.',
    implementation:'Inspect the Adafruit Eagle files for placement and breakout strategy. Illustrations summarize the architecture.',
    testing:'Plan USB enumeration, serial loopback and logic-level checks.',
    sources:[source('Adafruit CP2104 Friend PCB','Limor Fried for Adafruit Industries','adafruit/Adafruit-CP2104-Friend-PCB','Creative Commons Attribution-ShareAlike (upstream notice)',['Adafruit CP2104 Friend.sch','Adafruit CP2104 Friend.brd','license.txt'],undefined,'https://learn.adafruit.com/adafruit-cp2102n-cp2104-friend-usb-to-serial-converter')],
  },
  {
    slug:'environmental-monitoring-system', path:'iot/environment-monitor', title:'Environmental Monitoring System',
    summary:'Publish temperature and humidity readings to a live monitoring dashboard.',
    objective:'Define an ESP32 telemetry path with timestamped readings and recovery after Wi-Fi interruption.',
    technologies:['ESP32','MQTT','DHT11','Node-RED','Wi-Fi'], components:['ESP32','DHT11','Mosquitto broker','Node-RED dashboard'],
    features:['Wireless telemetry','Sensor monitoring','Dashboard visualization','Historical readings'],
    architecture:['DHT11 sensor','ESP32 over Wi-Fi','MQTT broker','Node-RED dashboard'],
    specifications:[['Measurements','Temperature and relative humidity'],['Transport','MQTT over Wi-Fi']],
    hardware:'The DHT11 connects to an ESP32 on a local wireless network.',
    software:'Publish sensor measurements to an MQTT broker and use Node-RED to display them over time.',
    implementation:'The upstream PlatformIO source and report establish the telemetry architecture. Dashboard media is an illustration with no measured data.',
    testing:'Check invalid samples, broker restart, reconnection and duplicate or delayed readings.',
    sources:[source('Temperature and Humidity Sensor Project','João Alex Arruda da Silva','joaoalexarruda/esp32_dht11_mosquitto_node-red','No license confirmed',['src/main.cpp','platformio.ini','ProjetoFinal_JoaoAlexArrudaDaSilva.pdf'])],
  },
  {
    slug:'wifi-smart-home-controller', path:'iot/smart-home', title:'Wi-Fi Smart Home Controller',
    summary:'Switch connected low-voltage devices using a responsive local web interface.',
    objective:'Provide local control with readable device state and predictable reset behavior.',
    technologies:['ESP8266','Arduino','Wi-Fi','HTML','CSS'], components:['ESP8266 NodeMCU','Relay module','Low-voltage load','Browser client'],
    features:['Remote switching','Device status','Mobile-friendly controls'],
    architecture:['Browser controls','ESP8266 web server','GPIO relay','Low-voltage load'],
    specifications:[['Network','Local ESP8266 Wi-Fi access point'],['Loads','Low-voltage demonstration loads']],
    hardware:'The ESP8266 drives a relay module that switches the demonstration load.',
    software:'Serve a responsive control page and return the actual commanded relay state after a request.',
    implementation:'The local MIT snapshot contains SmartHome.ino and project images. Its public origin could not be confirmed from the snapshot.',
    testing:'Check reset defaults, stale browser state, network reconnect and repeated relay commands.',
    sources:[source('Smart Home Automation Using ESP8266','Astuti',undefined,'MIT',['SmartHome.ino','readme.md','LICENSE','images/'],'Downloaded folder: smart-home-automation-esp8266.'),source('Tasmota','Theo Arends and contributors','arendst/Tasmota','GPL-3.0',['tasmota/','LICENSE'],'Related public ESP8266 web-control firmware; separate from the local project.')],
    media:[['dashboard.webp','Original author’s smart-home control panel demonstration','Astuti'],['prototype.webp','Original author’s ESP8266 and relay prototype','Astuti']],
    mediaLicense:'LICENSE.txt',
  },
  {
    slug:'plc-traffic-light-controller', path:'automation/traffic-light', title:'PLC Traffic Light Controller',
    summary:'Model timed traffic signal changes and visualize the sequence in CODESYS.',
    objective:'Define a simulator sequence that exercises signal timing and conflicting outputs.',
    technologies:['CODESYS','Ladder Logic','Structured Text','PLC timers'], components:['CODESYS soft PLC','Timer blocks','Simulated lamps','HMI display'],
    features:['Timed switching','Signal sequences','HMI visualization'],
    architecture:['Timer events','PLC sequence','Signal outputs','HMI states'],
    specifications:[['Environment','CODESYS simulation'],['I/O','Simulated signal lamps']],
    hardware:'The portfolio scope is simulated I/O, with visual indicators for signal outputs.',
    software:'Use timed states in Structured Text or Ladder Logic and expose current state to an HMI.',
    implementation:'The MIT upstream project provides a CODESYS Structured Text simulation. The Ladder Logic approach is a separate design option.',
    testing:'Exercise startup, all-red transitions, timer rollover and conflicting-signal prevention in simulation.',
    sources:[source('PLC Traffic Control','tkucic','tkucic/plc_traffic_control','MIT',['plc_traffic_control.project','plc_traffic_control.xml','docs/'])],
  },
  {
    slug:'automatic-water-tank-controller', path:'automation/water-tank', title:'Automatic Water Tank Controller',
    summary:'Simulate level monitoring and automatic pump and valve control.',
    objective:'Define interlocks and automatic or manual modes before commissioning any equipment.',
    technologies:['CODESYS','PLC','HMI','Structured Text'], components:['CODESYS soft PLC','Simulated level sensors','Pump and valve models','HMI'],
    features:['Level monitoring','Automatic and manual modes','Pump control','Interlocks'],
    architecture:['Tank level','PLC permissives','Pump and valves','HMI and alarms'],
    specifications:[['Environment','CODESYS simulation'],['Operating modes','Automatic and manual design scope']],
    hardware:'Model level sensors, pumps and valves as simulated I/O with command and feedback states.',
    software:'In Structured Text, evaluate permissives before issuing outputs and present states and alarms on the HMI.',
    implementation:'The upstream three-tank project is a reference for command-feedback control and alarm handling.',
    testing:'Exercise low and high level, feedback loss, mode transfer and manual interlocks in simulation.',
    sources:[source('ThreeTank-CODESYS-WaterTransfer','mohammadHamdan96-Eng','mohammadHamdan96-Eng/ThreeTank-CODESYS-WaterTransfer','MIT',['codesys/','docs/','ThreeTank_CODESYS_Project.pdf'])],
  },
  {
    slug:'12v-to-5v-dc-dc-buck-converter', path:'power/buck-converter', title:'12V-to-5V DC/DC Buck Converter',
    summary:'Design a KiCad step-down board around a fixed-output LM2596 switching regulator.',
    objective:'Review a 12 V nominal input to 5 V output design and define validation under load.',
    technologies:['KiCad','LM2596','Switching regulation','Power electronics'], components:['LM2596S-5','Schottky diode','Inductor','Input and output capacitors'],
    features:['Voltage conversion','Component selection','Schematic and PCB','Power-path review'],
    architecture:['12 V input','LM2596 switch','Diode and inductor','5 V output filter'],
    specifications:[['Design input','12 V DC nominal'],['Design output','5 V DC'],['Topology','Non-isolated step-down']],
    hardware:'The regulator, diode and inductor form the switching path with local input and output filtering.',
    software:'No firmware is required. KiCad files capture the board and schematic.',
    implementation:'The upstream KiCad design, schematic, layout and 3D render were reviewed. The gallery credits the upstream images.',
    testing:'Plan current-limited bring-up, no-load and loaded output checks, ripple and thermal measurements.',
    sources:[source('LM2596 Buck Converter PCB — 12 V to 5 V','Alwin Babu','Alwinn07/LM2596-Buck-Converter-PCB','MIT',['KiCad/BUCK CONVERTER.kicad_sch','KiCad/BUCK CONVERTER.kicad_pcb','Images/','DATASHEETS/'])],
    media:[['pcb-3d.webp','Original author’s 3D render of the LM2596 board','Alwin Babu'],['schematic.webp','Original author’s buck converter schematic','Alwin Babu'],['pcb-layout.webp','Original author’s KiCad routing view','Alwin Babu']],
    mediaLicense:'LICENSE.txt',
  },
  {
    slug:'single-cell-lithium-battery-charger', path:'power/battery-charger', title:'Single-Cell Lithium Battery Charger',
    summary:'Review a compact TP4056 charger with single-cell protection.',
    objective:'Trace the charging and protection paths and document what must be verified before use.',
    technologies:['KiCad','TP4056','DW01A','Lithium-ion charging'], components:['TP4056 charger','DW01A protection IC','FS8205A MOSFET','Single 18650 cell holder'],
    features:['Charging control','Protection circuitry','Component selection','PCB layout'],
    architecture:['USB input','TP4056 charger','DW01A and MOSFETs','18650 cell'],
    specifications:[['Battery format','One 18650 Li-ion cell'],['Protection reference','DW01A and FS8205A']],
    hardware:'The charger and protection ICs serve different functions and are reviewed separately in the power path.',
    software:'No firmware is required. The reference supplies a KiCad schematic, board and fabrication outputs.',
    implementation:'Local KiCad source and the original repository were inspected. The original author reports bench bring-up. Portfolio media illustrates the architecture.',
    testing:'A separate validation record would need charge termination, protection behavior and thermal measurements.',
    sources:[source('18650 Cell Charger','Kelvin Zigah','kelvinzigah/18650-Cell-Charger','No license confirmed',['18650_charger_v1.kicad_sch','18650_charger_v1.kicad_pcb','production/','README.md'],'Upstream fabrication and bring-up are the original author’s work.')],
  },
];

const serviceIds = {
  embedded: 'embedded-systems', firmware: 'firmware-development', pcb: 'pcb-electronics',
  iot: 'iot-development', automation: 'industrial-automation', power: 'power-electronics',
} as const;

function serviceFor(path: string) {
  const group = path.split('/')[0] as keyof typeof serviceIds;
  const service = services.find(item => item.slug === serviceIds[group]);
  if (!service) throw new Error('Missing service for ' + path);
  return service;
}

export const practicalProjects: Project[] = entries.map((entry, order) => {
  const service = serviceFor(entry.path);
  const root = '/images/projects/' + entry.path + '/';
  const illustrations: ProjectImage[] = [
    {src:root+'cover.webp',alt:entry.title+' illustrative design overview',classification:'Illustrative technical imagery'},
    {src:root+'architecture.webp',alt:entry.title+' architecture and verification checklist',classification:'Illustrative technical imagery'},
    ...(entry.illustrations ?? []).map(([name, alt]): ProjectImage => ({
      src:root+name, alt, classification:'Illustrative technical imagery',
    })),
  ];
  const referenceMedia = entry.media?.map(([name, alt, credit, classification]): ProjectImage => ({
    src:root+name, alt, credit, classification:classification ?? 'Reference material',
  })) ?? [];
  const coverImage = referenceMedia[0] ?? illustrations[0];
  const gallery = [...referenceMedia.slice(1), ...(referenceMedia.length ? illustrations : illustrations.slice(1))];
  const presentationFrames = entry.presentation?.flatMap(({ imageName, ...frame }) => {
    const image = [coverImage, ...gallery].find(item => item.src === root + imageName);
    return image ? [{ ...frame, image }] : [];
  }) ?? [{id:'overview',image:coverImage}];
  return {
    id: entry.slug, slug: entry.slug, title: entry.title, serviceId: service.slug, category: service.category,
    order:entry.order ?? order, enabled:entry.enabled ?? true, featured:true, status:'Concept',
    implementationStatus:entry.implementationStatus ?? 'Reference project',
    evidenceLevel:entry.evidenceLevel ?? (referenceMedia.length ? 'Upstream reference material' : 'Illustrative concept'),
    summary:entry.summary, description:entry.objective, technologies:entry.technologies,
    components:entry.components, features:entry.features, requirements:entry.features,
    responsibilities:['Reference review and portfolio documentation'],
    architecture:entry.architecture, specifications:entry.specifications,
    hardwareArchitecture:entry.hardware, firmwareArchitecture:entry.software,
    implementation:entry.implementation, testing:entry.testing, challenges:entry.objective,
    results:entry.results ?? 'Independent reproduction and validation results are pending.',
    deliverables:['Source attribution','Technical scope','Review and validation plan'],
    sources:entry.sources, github:entry.sources.find(item => item.url)?.url,
    modifications:entry.modifications ?? [],
    coverImage, gallery, presentationFrames, videos:entry.videos,
    relatedProjects:entries.filter(item => item !== entry && serviceFor(item.path) === service).map(item => item.slug),
    documents:[...(entry.documents ?? []), ...(entry.mediaLicense ? [{title:'License for upstream media',href:root+entry.mediaLicense}] : [])],
  };
});

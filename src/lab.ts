export const articles = [
  {
    slug:'first-power-on-checklist', title:'A checklist for first board power-on', category:'PCB prototypes and troubleshooting',
    summary:'A bench procedure for checking a new low-voltage board before firmware bring-up.',
    sections:[
      ['Objective','Check the assembly and power rails before attaching external modules or loading application firmware.'],
      ['Setup','Use a schematic, assembly drawing, multimeter and a bench supply set within the design limits. Keep peripherals disconnected.'],
      ['Methodology','Inspect orientation and connector polarity. Check for unintended shorts, then apply current-limited power and verify the rails in sequence. Stop if the current limit is reached unexpectedly.'],
      ['Observations to record','Record board revision, input current, rail voltages, unexpected heating and any rework. Compare observations with the design limits.'],
      ['Conclusions','Proceed to firmware bring-up after the power checks pass. Use deviations to prioritize continuity, assembly or component checks.'],
    ],
  },
  {
    slug:'mqtt-offline-behavior', title:'Designing an MQTT node for disconnects', category:'Communication protocols',
    summary:'A test plan for sensor data collected while a connection is unavailable.',
    sections:[
      ['Objective','Define what should happen to queued readings when an MQTT client loses access to its broker.'],
      ['Setup','Use a development board, test broker and subscriber that logs timestamps and message IDs. Configure a bounded queue and a known sampling interval.'],
      ['Methodology','Observe normal reporting, disconnect the network, restart the broker and restore the link. Repeat with the queue near capacity.'],
      ['Observations to record','Check sampling intervals, backlog order, duplicates and which readings are dropped when the queue fills. Record both device and subscriber logs.'],
      ['Conclusions','Use the observed behavior to confirm whether the buffer policy and reconnect logic meet the application requirements. Define how the subscriber handles gaps and duplicates.'],
    ],
  },
  {
    slug:'microcontroller-input-timing', title:'Checking microcontroller input timing', category:'Microcontroller experiments and firmware testing',
    summary:'A repeatable way to measure the delay from an input change to a firmware response.',
    sections:[
      ['Objective','Measure the response delay and variability from a digital input to a corresponding output under representative firmware load.'],
      ['Setup','Use a development board, a compatible signal source and a two-channel logic analyzer. Capture the input and response output together.'],
      ['Methodology','Apply repeatable input transitions and collect traces during idle operation and during representative protocol or sensor activity. Record the code revision and configuration.'],
      ['Observations to record','Compare input and output edges. Record delay range, missed edges and recurring patterns under load.'],
      ['Conclusions','Compare measurements with the device timing requirement. If delays exceed the requirement, investigate task scheduling or interrupt handling and repeat the same capture.'],
    ],
  },
];

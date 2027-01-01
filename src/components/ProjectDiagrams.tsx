import type { ProjectItem } from '../data/portfolio';

interface DiagramProps {
  type: ProjectItem['diagramType'];
}

export function ProjectDiagram({ type }: DiagramProps) {
  if (type === 'vehicle-intrusion') {
    return (
      <svg
        viewBox="0 0 680 220"
        role="img"
        aria-label="Block diagram of the Confidence-Scored Multi-Sensor Vehicle Intrusion Detection System"
        className="w-full h-auto block"
      >
        <defs>
          <marker
            id="arrow-blue"
            viewBox="0 0 10 10"
            refX="8"
            refY="5"
            markerWidth="6"
            markerHeight="6"
            orient="auto-start-reverse"
          >
            <path d="M 0 1 L 10 5 L 0 9 z" fill="#60A5FA" />
          </marker>
        </defs>

        <rect width="680" height="220" rx="12" fill="#0E1218" />

        <g stroke="rgba(255,255,255,0.06)" strokeWidth="1">
          <path d="M0 55 H680 M0 110 H680 M0 165 H680 M170 0 V220 M340 0 V220 M510 0 V220" />
        </g>

        <g>
          <rect x="28" y="34" width="136" height="60" rx="8" fill="#151B24" stroke="#334155" />
          <text x="96" y="60" textAnchor="middle" fill="#F2F4F8" fontSize="12" fontFamily="DM Sans, sans-serif" fontWeight="600">
            SW-420 Sensor
          </text>
          <text x="96" y="78" textAnchor="middle" fill="#98A2B3" fontSize="10" fontFamily="IBM Plex Mono, monospace">
            Vibration Input
          </text>

          <rect x="28" y="126" width="136" height="60" rx="8" fill="#151B24" stroke="#334155" />
          <text x="96" y="152" textAnchor="middle" fill="#F2F4F8" fontSize="12" fontFamily="DM Sans, sans-serif" fontWeight="600">
            Reed Switch
          </text>
          <text x="96" y="170" textAnchor="middle" fill="#98A2B3" fontSize="10" fontFamily="IBM Plex Mono, monospace">
            Door Trigger
          </text>
        </g>

        <path d="M164 64 H206 V96 H228" fill="none" stroke="#60A5FA" strokeWidth="1.5" markerEnd="url(#arrow-blue)" />
        <path d="M164 156 H206 V124 H228" fill="none" stroke="#60A5FA" strokeWidth="1.5" markerEnd="url(#arrow-blue)" />

        <rect x="232" y="48" width="196" height="124" rx="10" fill="#131D2E" stroke="#3B82F6" strokeWidth="1.5" />
        <text x="330" y="76" textAnchor="middle" fill="#60A5FA" fontSize="11" fontFamily="IBM Plex Mono, monospace">
          ARDUINO MCU
        </text>
        <text x="330" y="98" textAnchor="middle" fill="#F2F4F8" fontSize="13" fontFamily="DM Sans, sans-serif" fontWeight="600">
          Confidence Scorer
        </text>
        <line x1="254" y1="112" x2="406" y2="112" stroke="rgba(255,255,255,0.12)" />
        <text x="330" y="131" textAnchor="middle" fill="#CBD5E1" fontSize="10" fontFamily="IBM Plex Mono, monospace">
          5s dual-sensor bonus
        </text>
        <text x="330" y="148" textAnchor="middle" fill="#98A2B3" fontSize="10" fontFamily="IBM Plex Mono, monospace">
          &lt;40 Log · 40–69 Hold 8s
        </text>
        <text x="330" y="163" textAnchor="middle" fill="#60A5FA" fontSize="10" fontFamily="IBM Plex Mono, monospace">
          70+ Alert Trigger
        </text>

        <path d="M428 84 H466 V56 H490" fill="none" stroke="#60A5FA" strokeWidth="1.5" markerEnd="url(#arrow-blue)" />
        <path d="M428 110 H490" fill="none" stroke="#60A5FA" strokeWidth="1.5" markerEnd="url(#arrow-blue)" />
        <path d="M428 136 H466 V164 H490" fill="none" stroke="#60A5FA" strokeWidth="1.5" markerEnd="url(#arrow-blue)" />

        <g>
          <rect x="494" y="26" width="158" height="52" rx="8" fill="#151B24" stroke="#334155" />
          <text x="573" y="49" textAnchor="middle" fill="#F2F4F8" fontSize="12" fontFamily="DM Sans, sans-serif" fontWeight="600">
            Buzzer &amp; LED
          </text>
          <text x="573" y="66" textAnchor="middle" fill="#98A2B3" fontSize="10" fontFamily="IBM Plex Mono, monospace">
            Escalates on retry
          </text>

          <rect x="494" y="88" width="158" height="52" rx="8" fill="#151B24" stroke="#334155" />
          <text x="573" y="111" textAnchor="middle" fill="#F2F4F8" fontSize="12" fontFamily="DM Sans, sans-serif" fontWeight="600">
            SIM800L GSM
          </text>
          <text x="573" y="128" textAnchor="middle" fill="#98A2B3" fontSize="10" fontFamily="IBM Plex Mono, monospace">
            SMS · 3x Retry Loop
          </text>

          <rect x="494" y="150" width="158" height="52" rx="8" fill="#151B24" stroke="#334155" />
          <text x="573" y="173" textAnchor="middle" fill="#F2F4F8" fontSize="12" fontFamily="DM Sans, sans-serif" fontWeight="600">
            EEPROM Storage
          </text>
          <text x="573" y="190" textAnchor="middle" fill="#98A2B3" fontSize="10" fontFamily="IBM Plex Mono, monospace">
            Unsent Flag · 60s Retry
          </text>
        </g>
      </svg>
    );
  }

  if (type === 'dc-motor') {
    return (
      <svg
        viewBox="0 0 680 200"
        role="img"
        aria-label="Block diagram of the Analog DC Motor Monitoring and Protection Circuit"
        className="w-full h-auto block"
      >
        <defs>
          <marker
            id="arrow-motor"
            viewBox="0 0 10 10"
            refX="8"
            refY="5"
            markerWidth="6"
            markerHeight="6"
            orient="auto-start-reverse"
          >
            <path d="M 0 1 L 10 5 L 0 9 z" fill="#60A5FA" />
          </marker>
        </defs>
        <rect width="680" height="200" rx="12" fill="#0E1218" />
        <g stroke="rgba(255,255,255,0.06)" strokeWidth="1">
          <path d="M0 50 H680 M0 100 H680 M0 150 H680 M170 0 V200 M340 0 V200 M510 0 V200" />
        </g>

        <rect x="28" y="66" width="128" height="68" rx="8" fill="#151B24" stroke="#334155" />
        <text x="92" y="96" textAnchor="middle" fill="#F2F4F8" fontSize="12" fontFamily="DM Sans, sans-serif" fontWeight="600">
          DC Motor Load
        </text>
        <text x="92" y="114" textAnchor="middle" fill="#98A2B3" fontSize="10" fontFamily="IBM Plex Mono, monospace">
          V &amp; I Operating Bus
        </text>

        <path d="M156 100 H196" fill="none" stroke="#60A5FA" strokeWidth="1.5" markerEnd="url(#arrow-motor)" />

        <rect x="200" y="54" width="144" height="92" rx="8" fill="#151B24" stroke="#334155" />
        <text x="272" y="88" textAnchor="middle" fill="#F2F4F8" fontSize="12" fontFamily="DM Sans, sans-serif" fontWeight="600">
          Analog Sensing
        </text>
        <text x="272" y="106" textAnchor="middle" fill="#98A2B3" fontSize="10" fontFamily="IBM Plex Mono, monospace">
          Current &amp; Voltage
        </text>
        <text x="272" y="122" textAnchor="middle" fill="#98A2B3" fontSize="10" fontFamily="IBM Plex Mono, monospace">
          Monitoring Stage
        </text>

        <path d="M344 100 H384" fill="none" stroke="#60A5FA" strokeWidth="1.5" markerEnd="url(#arrow-motor)" />

        <rect x="388" y="54" width="120" height="92" rx="8" fill="#131D2E" stroke="#3B82F6" strokeWidth="1.5" />
        <text x="448" y="90" textAnchor="middle" fill="#60A5FA" fontSize="10" fontFamily="IBM Plex Mono, monospace">
          LIMIT CHECK
        </text>
        <text x="448" y="110" textAnchor="middle" fill="#F2F4F8" fontSize="12" fontFamily="DM Sans, sans-serif" fontWeight="600">
          Threshold
        </text>
        <text x="448" y="126" textAnchor="middle" fill="#F2F4F8" fontSize="12" fontFamily="DM Sans, sans-serif" fontWeight="600">
          Detection
        </text>

        <path d="M508 82 H534 V60 H548" fill="none" stroke="#60A5FA" strokeWidth="1.5" markerEnd="url(#arrow-motor)" />
        <path d="M508 118 H534 V140 H548" fill="none" stroke="#60A5FA" strokeWidth="1.5" markerEnd="url(#arrow-motor)" />

        <rect x="552" y="34" width="104" height="52" rx="8" fill="#151B24" stroke="#334155" />
        <text x="604" y="57" textAnchor="middle" fill="#F2F4F8" fontSize="11" fontFamily="DM Sans, sans-serif" fontWeight="600">
          LED &amp; Buzzer
        </text>
        <text x="604" y="73" textAnchor="middle" fill="#98A2B3" fontSize="9.5" fontFamily="IBM Plex Mono, monospace">
          Warning Alert
        </text>

        <rect x="552" y="114" width="104" height="52" rx="8" fill="#151B24" stroke="#334155" />
        <text x="604" y="137" textAnchor="middle" fill="#F2F4F8" fontSize="11" fontFamily="DM Sans, sans-serif" fontWeight="600">
          Trip Action
        </text>
        <text x="604" y="153" textAnchor="middle" fill="#98A2B3" fontSize="9.5" fontFamily="IBM Plex Mono, monospace">
          Cut Motor Load
        </text>
      </svg>
    );
  }

  if (type === 'resume-eval') {
    return (
      <svg
        viewBox="0 0 680 180"
        role="img"
        aria-label="Pipeline diagram of the Java AI-Assisted Resume Evaluation project"
        className="w-full h-auto block"
      >
        <defs>
          <marker
            id="arrow-java"
            viewBox="0 0 10 10"
            refX="8"
            refY="5"
            markerWidth="6"
            markerHeight="6"
            orient="auto-start-reverse"
          >
            <path d="M 0 1 L 10 5 L 0 9 z" fill="#60A5FA" />
          </marker>
        </defs>
        <rect width="680" height="180" rx="12" fill="#0E1218" />
        <g stroke="rgba(255,255,255,0.06)" strokeWidth="1">
          <path d="M0 60 H680 M0 120 H680 M226 0 V180 M453 0 V180" />
        </g>

        <rect x="34" y="54" width="166" height="72" rx="8" fill="#151B24" stroke="#334155" />
        <text x="117" y="86" textAnchor="middle" fill="#F2F4F8" fontSize="12" fontFamily="DM Sans, sans-serif" fontWeight="600">
          Resume Input
        </text>
        <text x="117" y="105" textAnchor="middle" fill="#98A2B3" fontSize="10" fontFamily="IBM Plex Mono, monospace">
          Candidate Skills Data
        </text>

        <path d="M200 90 H248" fill="none" stroke="#60A5FA" strokeWidth="1.5" markerEnd="url(#arrow-java)" />

        <rect x="252" y="44" width="176" height="92" rx="8" fill="#131D2E" stroke="#3B82F6" strokeWidth="1.5" />
        <text x="340" y="75" textAnchor="middle" fill="#60A5FA" fontSize="10" fontFamily="IBM Plex Mono, monospace">
          JAVA ENGINE
        </text>
        <text x="340" y="96" textAnchor="middle" fill="#F2F4F8" fontSize="12.5" fontFamily="DM Sans, sans-serif" fontWeight="600">
          Requirement Matcher
        </text>
        <text x="340" y="116" textAnchor="middle" fill="#98A2B3" fontSize="10" fontFamily="IBM Plex Mono, monospace">
          Industry Skill Benchmarks
        </text>

        <path d="M428 90 H476" fill="none" stroke="#60A5FA" strokeWidth="1.5" markerEnd="url(#arrow-java)" />

        <rect x="480" y="54" width="166" height="72" rx="8" fill="#151B24" stroke="#334155" />
        <text x="563" y="86" textAnchor="middle" fill="#F2F4F8" fontSize="12" fontFamily="DM Sans, sans-serif" fontWeight="600">
          Evaluation Output
        </text>
        <text x="563" y="105" textAnchor="middle" fill="#98A2B3" fontSize="10" fontFamily="IBM Plex Mono, monospace">
          Alignment &amp; Gap Review
        </text>
      </svg>
    );
  }

  return (
    <svg
      viewBox="0 0 680 180"
      role="img"
      aria-label="Architecture diagram of the Cyber Security Complaint Portal built with React and Flask"
      className="w-full h-auto block"
    >
      <defs>
        <marker
          id="arrow-portal"
          viewBox="0 0 10 10"
          refX="8"
          refY="5"
          markerWidth="6"
          markerHeight="6"
          orient="auto-start-reverse"
        >
          <path d="M 0 1 L 10 5 L 0 9 z" fill="#60A5FA" />
        </marker>
      </defs>
      <rect width="680" height="180" rx="12" fill="#0E1218" />
      <g stroke="rgba(255,255,255,0.06)" strokeWidth="1">
        <path d="M0 60 H680 M0 120 H680 M226 0 V180 M453 0 V180" />
      </g>

      <rect x="34" y="54" width="166" height="72" rx="8" fill="#151B24" stroke="#334155" />
      <text x="117" y="86" textAnchor="middle" fill="#F2F4F8" fontSize="12" fontFamily="DM Sans, sans-serif" fontWeight="600">
        React Interface
      </text>
      <text x="117" y="105" textAnchor="middle" fill="#98A2B3" fontSize="10" fontFamily="IBM Plex Mono, monospace">
        Complaint Intake UI
      </text>

      <path d="M200 90 H248" fill="none" stroke="#60A5FA" strokeWidth="1.5" markerEnd="url(#arrow-portal)" />

      <rect x="252" y="44" width="176" height="92" rx="8" fill="#131D2E" stroke="#3B82F6" strokeWidth="1.5" />
      <text x="340" y="75" textAnchor="middle" fill="#60A5FA" fontSize="10" fontFamily="IBM Plex Mono, monospace">
        FLASK API
      </text>
      <text x="340" y="96" textAnchor="middle" fill="#F2F4F8" fontSize="12.5" fontFamily="DM Sans, sans-serif" fontWeight="600">
        Python Backend
      </text>
      <text x="340" y="116" textAnchor="middle" fill="#98A2B3" fontSize="10" fontFamily="IBM Plex Mono, monospace">
        Validation &amp; Routing
      </text>

      <path d="M428 90 H476" fill="none" stroke="#60A5FA" strokeWidth="1.5" markerEnd="url(#arrow-portal)" />

      <rect x="480" y="54" width="166" height="72" rx="8" fill="#151B24" stroke="#334155" />
      <text x="563" y="86" textAnchor="middle" fill="#F2F4F8" fontSize="12" fontFamily="DM Sans, sans-serif" fontWeight="600">
        Complaint Record
      </text>
      <text x="563" y="105" textAnchor="middle" fill="#98A2B3" fontSize="10" fontFamily="IBM Plex Mono, monospace">
        Structured Case Log
      </text>
    </svg>
  );
}

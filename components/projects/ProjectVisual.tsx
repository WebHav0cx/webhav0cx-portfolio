import {
  School,
  ShieldCheck,
  Hospital,
  FingerprintPattern,
  Users,
  BookOpen,
  Check,
  Bell,
  Activity,
} from "lucide-react";

/** Conceptual vector illustrations; intentionally not represented as product screenshots. */
export function ProjectVisual({
  kind,
  large = false,
}: {
  kind: string;
  large?: boolean;
}) {
  if (kind === "nexus")
    return (
      <div
        className={`project-visual nexus-visual ${large ? "visual-large" : ""}`}
        role="img"
        aria-label="Conceptual Nexus workflow: teacher marks attendance, administrator approves, parent is notified"
      >
        <div className="visual-grid" />
        <div className="nexus-window">
          <div className="window-bar">
            <span className="window-dots">
              <i />
              <i />
              <i />
            </span>
            <span className="mono">nexus / connected school</span>
            <School size={15} />
          </div>
          <div className="nexus-body">
            <div className="mock-sidebar">
              <span className="mock-logo">
                n<span>.</span>
              </span>
              <span className="mock-nav-line selected" />
              <span className="mock-nav-line" />
              <span className="mock-nav-line" />
              <span className="mock-nav-line" />
              <BookOpen size={17} />
            </div>
            <div className="mock-content">
              <div className="mock-page-title">
                <span>Attendance, connected.</span>
                <span className="mock-pill">Workflow</span>
              </div>
              <div className="workflow-cards">
                <div>
                  <Users size={19} />
                  <span>Teacher</span>
                  <small>Mark attendance</small>
                </div>
                <span className="workflow-connector" />
                <div>
                  <Check size={19} />
                  <span>Admin</span>
                  <small>Review & approve</small>
                </div>
                <span className="workflow-connector" />
                <div>
                  <Bell size={19} />
                  <span>Parent</span>
                  <small>Stay informed</small>
                </div>
              </div>
              <div className="mock-bottom">
                <span className="mock-line long" />
                <span className="mock-line" />
                <span className="mock-line medium" />
              </div>
            </div>
          </div>
        </div>
        <span className="visual-footnote mono">
          CONCEPTUAL WORKFLOW · NOT A PRODUCT SCREENSHOT
        </span>
      </div>
    );
  return (
    <div
      className={`project-visual medatlas-visual ${large ? "visual-large" : ""}`}
      role="img"
      aria-label="Conceptual MedAtlas network connecting hospitals, clinics and laboratories through a healthcare identity layer"
    >
      <div className="visual-grid" />
      <div className="network-orbit orbit-a" />
      <div className="network-orbit orbit-b" />
      <svg
        className="network-connections"
        viewBox="0 0 600 350"
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        <path d="M300 175 116 80M300 175 490 80M300 175 115 270M300 175 490 270" />
      </svg>
      <div className="network-center">
        <FingerprintPattern size={39} strokeWidth={1.2} />
        <span>
          medatlas<span className="accent">.</span>
        </span>
        <small>Identity & discovery</small>
      </div>
      <div className="provider-node node-hospital">
        <Hospital size={20} />
        <span>Hospitals</span>
      </div>
      <div className="provider-node node-clinic">
        <Activity size={20} />
        <span>Clinics</span>
      </div>
      <div className="provider-node node-lab">
        <ShieldCheck size={20} />
        <span>Laboratories</span>
      </div>
      <div className="provider-node node-diagnostic">
        <Activity size={20} />
        <span>Diagnostics</span>
      </div>
      <span className="visual-footnote mono">
        CONCEPTUAL NETWORK · PROPOSED DIRECTION
      </span>
    </div>
  );
}

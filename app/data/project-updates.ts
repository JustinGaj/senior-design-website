type ProjectUpdate = {
  id: string;
  date: string;
  title: string;
  category: string;
  summary: string;
  image: "engineering" | "concept" | "flight";
  paragraphs: string[];
};

// Manually checked against all four Plane boards on December 13, 2026.
// Report dates are the ends of the November 1–14, November 15–28,
// and November 29–December 12 reporting periods, with status checked December 13.
// Completed dates below are tracker completion records, not inferred target dates.
// Dec 13: MECH-9 In Progress; MECH-10 Backlog (created Dec 1);
// HDWE-4/5 Todo; HDWE-6 Backlog (created Dec 6); SOFT-6 Backlog (created Dec 8).
// Nov 29: MECH-4/5 completed Nov 15; MECH-7/8 completed Nov 18;
// SOFT-4/5 completed Nov 23; SOFT-3 In Progress, Nov 23 comment confirms
// local implementation only. PMGT-18's Nov 23 comment confirms NX installation
// while Xpedition licensing remains pending despite the task's Done status.
// Nov 15: PMGT-16 and MECH-3 completed Nov 12.
// Individual subsystem analysis completion was confirmed directly by the team.
// The two original October posts remain as dated history.
export const projectUpdates: ProjectUpdate[] = [
  {
    id: "engineering-progress-2026-12-13",
    date: "2026-12-13",
    title: "Assembly, controls, and electronics planning",
    category: "Engineering",
    summary:
      "Gimbal assembly remains in progress. The latest planning tasks cover pitch-and-roll control equations, controller specifications, and a review of the onboard-compute requirement.",
    image: "engineering",
    paragraphs: [
      "The assembly combining the vibration dampener, drone plate, and gimbal board remains in progress. A preliminary control-system task was added on December 1 to derive the gimbal's pitch-and-roll motion equations and is currently in the backlog.",
      "A December 6 hardware task calls for sharing the microcontroller and motor-controller model details across the team. That coordination item remains in the backlog. Alpha-prototype circuit design and the evaluation of IMU placement on the circuit board are still listed as tasks to do.",
      "On December 8, the team added a review of whether the current onboard computer is needed on the drone. The decision remains open. The website's project-management integration is also still in progress as the team works toward automatic updates.",
    ],
  },
  {
    id: "engineering-progress-2026-11-29",
    date: "2026-11-29",
    title: "Gimbal CAD and component milestones",
    category: "Design",
    summary:
      "Motor screening and IMU selection are complete, along with preliminary gimbal and dampener CAD. The Phase 2 website update and gateway-error task are also marked complete.",
    image: "concept",
    paragraphs: [
      "The motor-screening and gimbal-IMU selection tasks were marked complete on November 15. The preliminary gimbal-camera CAD model and the vibration-dampener model in NX were marked complete on November 18. The combined assembly remains in progress.",
      "The mechanical team has NX installed. Although the engineering-tool installation task is marked complete, its November 23 note says the electronics team is still waiting for valid Xpedition licensing. The circuit-design task identifies KiCad as a possible starting point while that access is resolved.",
      "The Phase 2 website-content task and the website gateway-error task were marked complete on November 23. A note on the project-management integration confirms that it worked locally, while the integration task itself remains in progress.",
    ],
  },
  {
    id: "engineering-progress-2026-11-15",
    date: "2026-11-15",
    title: "Phase 2 review and prototype direction",
    category: "Project planning",
    summary:
      "The Phase 2 presentation and alpha-prototype axis-selection tasks are complete. Individual subsystem analyses provide the foundation for the next design work.",
    image: "concept",
    paragraphs: [
      "The Phase 2 presentation task was marked complete on November 12. The team has also completed its individual subsystem analyses, bringing together the mechanical, hardware, and software work behind the optical tracking payload.",
      "The alpha-prototype axis-selection task was marked complete on November 12. Its scope compared alternative two-axis arrangements for the prototype. The subsequent design work includes motor screening, inertial-sensor selection, and preliminary CAD for the gimbal camera.",
    ],
  },
  {
    id: "phase-two-presentation",
    date: "2026-10-29",
    title: "Phase 2 presentation preparation underway",
    category: "Project planning",
    summary:
      "Individual subsystem analyses are complete, and the team is preparing the findings for the Phase 2 presentation targeted for November 3.",
    image: "concept",
    paragraphs: [
      "The Phase 2 presentation task was opened on October 29 and assigned to all six team members. It is now part of the Phase 2 project-management module, bringing the team together for the next design review.",
      "Our individual subsystem analyses are complete, providing a foundation for the next design review. The review requirements cover performance, physical constraints, cost, and component choices. The presentation will need to connect technical analysis to design decisions, document assumptions, and explain validation through appropriate calculations, diagrams, simulations, or experiments.",
    ],
  },
  {
    id: "component-recovery",
    date: "2026-10-29",
    title: "Component-recovery task completed",
    category: "Hardware",
    summary:
      "The task to locate missing components from the previous build has been marked Done, closing a hardware-recovery item in the project plan.",
    image: "engineering",
    paragraphs: [
      "On October 29, the team moved the component-recovery task from In Progress to Done. The task addressed locating parts from the previous year's disassembled system, with the camera identified as the highest-priority component.",
      "This closes the recovery work item alongside ongoing preparation for the Phase 2 review. The tracker keeps the completed task and its history available as the team documents the system's components and design decisions.",
    ],
  },
];

// === v1-active types ===
export * from "./user";
export * from "./project";

// === v2: dormant type exports — kept active so dormant components still type-check ===
// These types are just definitions (no runtime cost). Safe to keep exported.
export * from "./idea";
export * from "./analytics";
export * from "./leaderboard";
export * from "./directory";
export * from "./financial";
export * from "./goals";
export * from "./feedback";
export * from "./pricing";
export * from "./build-public";

// Activity types
export type ActivityType =
  | "commit"
  | "revenue"
  | "signup"
  | "launch"
  | "milestone"
  | "idea_validated";

export interface ActivityItem {
  id: string;
  type: ActivityType;
  title: string;
  description?: string;
  projectId?: string;
  projectName?: string;
  timestamp: Date;
  metadata?: Record<string, unknown>;
}

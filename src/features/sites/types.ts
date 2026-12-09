export type StudyStatus = "Active" | "Completed" | "Paused";
export type RiskLevel = "Low" | "Medium" | "High";
export type IssueStatus = "Open" | "Acknowledged" | "Resolved";

export interface Study {
  id: string;
  name: string;
  phase: string;
  status: StudyStatus;
  targetEnrollment: number;
}

export interface ResearchSite {
  id: string;
  studyId: string;
  name: string;
  city: string;
  investigator: string;
  enrollment: { target: number; enrolled: number };
  openQueries: number;
  overdueVisits: number;
  riskLevel: RiskLevel;
}

export interface OperationalIssue {
  id: string;
  siteId: string;
  title: string;
  description: string;
  type: "Enrollment" | "Data Query" | "Visit";
  severity: RiskLevel;
  status: IssueStatus;
  createdAt: string;
}

export interface ActivityEvent {
  id: string;
  siteId: string;
  issueId?: string;
  action: string;
  description: string;
  timestamp: string;
}

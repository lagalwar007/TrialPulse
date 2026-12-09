import type { ResearchSite, OperationalIssue, ActivityEvent, Study } from '../features/sites/types';
import data from './data.json';

let sites = [...data.sites] as ResearchSite[];
let issues = [...data.issues] as OperationalIssue[];
let activities = [...data.activities] as ActivityEvent[];

export const studies = data.studies as Study[];

export async function getSites(): Promise<ResearchSite[]> {
  await new Promise((resolve) => setTimeout(resolve, 700));
  return [...sites];
}

export async function getStudies(): Promise<Study[]> {
  await new Promise((resolve) => setTimeout(resolve, 200));
  return [...studies];
}

export async function getIssues(siteId: string): Promise<OperationalIssue[]> {
  await new Promise((resolve) => setTimeout(resolve, 300));
  return issues.filter((issue) => issue.siteId === siteId);
}

export async function getActivities(siteId: string): Promise<ActivityEvent[]> {
  await new Promise((resolve) => setTimeout(resolve, 300));
  return activities
    .filter((activity) => activity.siteId === siteId)
    .sort((a, b) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime());
}

export async function acknowledgeIssue(issueId: string): Promise<{ id: string; status: 'Acknowledged' }> {
  await new Promise((resolve) => setTimeout(resolve, 400));
  const issue = issues.find((candidate) => candidate.id === issueId);
  if (!issue) throw new Error('Issue not found');
  if (issue.status === 'Acknowledged') {
    return { id: issueId, status: 'Acknowledged' };
  }
  issue.status = 'Acknowledged';
  activities.push({
    id: `ACT-${Date.now()}`,
    siteId: issue.siteId,
    issueId,
    action: 'Issue Acknowledged',
    description: `${issue.title} acknowledged by Clinical Operations Manager`,
    timestamp: new Date().toISOString(),
  });
  return { id: issueId, status: 'Acknowledged' };
}

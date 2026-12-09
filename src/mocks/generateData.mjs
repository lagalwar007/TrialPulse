// Deterministic generator for the synthetic TrialPulse dataset.
// Keeps the 10 hand-crafted sites (README demo script depends on SITE-002/Pune)
// and fills SITE-011..SITE-100 so the table has 100 records across 4 studies.
// Run: node src/mocks/generateData.mjs

import { writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, resolve } from 'node:path';

const HERE = dirname(fileURLToPath(import.meta.url));

// --- seeded PRNG (mulberry32) so regenerating never churns the dataset ---
function makeRandom(seed) {
  let a = seed;
  return function random() {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

const rand = makeRandom(20261208);
const pick = (list) => list[Math.floor(rand() * list.length)];
const intBetween = (min, max) => min + Math.floor(rand() * (max - min + 1));

const studies = [
  { id: 'ST-001', name: 'ONCO-2026', phase: 'Phase III', status: 'Active', targetEnrollment: 500 },
  { id: 'ST-002', name: 'CARDIO-2026', phase: 'Phase II', status: 'Active', targetEnrollment: 300 },
  { id: 'ST-003', name: 'NEURO-2026', phase: 'Phase II', status: 'Active', targetEnrollment: 250 },
  { id: 'ST-004', name: 'IMMUNO-2026', phase: 'Phase I', status: 'Active', targetEnrollment: 150 },
];

const cities = [
  'Mumbai', 'Pune', 'Delhi', 'Bangalore', 'Chennai', 'Hyderabad', 'Kolkata', 'Ahmedabad',
  'Nagpur', 'Surat', 'Jaipur', 'Lucknow', 'Kanpur', 'Indore', 'Thane', 'Bhopal',
  'Visakhapatnam', 'Pimpri', 'Patna', 'Vadodara', 'Ghaziabad', 'Ludhiana', 'Agra',
  'Nashik', 'Faridabad', 'Meerut', 'Rajkot', 'Kalyan', 'Vasai', 'Varanasi', 'Srinagar',
  'Aurangabad', 'Dhanbad', 'Amritsar', 'Navi Mumbai', 'Allahabad', 'Ranchi', 'Howrah',
  'Coimbatore', 'Jabalpur', 'Gwalior', 'Vijayawada', 'Jodhpur', 'Madurai', 'Raipur',
  'Kota', 'Chandigarh', 'Guwahati', 'Solapur', 'Hubli', 'Mysore', 'Tiruchirappalli',
  'Bareilly', 'Aligarh', 'Tiruppur', 'Gurgaon', 'Moradabad', 'Jalandhar', 'Bhubaneswar',
  'Salem', 'Warangal', 'Guntur', 'Bhiwandi', 'Saharanpur', 'Gorakhpur', 'Bikaner',
  'Amravati', 'Noida', 'Jamshedpur', 'Bhilai', 'Cuttack', 'Firozabad', 'Kochi',
  'Nellore', 'Bhavnagar', 'Dehradun', 'Durgapur', 'Asansol', 'Rourkela', 'Nanded',
  'Kolhapur', 'Ajmer', 'Akola', 'Gulbarga', 'Jamnagar', 'Ujjain', 'Loni',
  'Siliguri', 'Jhansi', 'Ulhasnagar', 'Jammu', 'Sangli', 'Mangalore', 'Erode',
  'Belgaum', 'Ambattur', 'Tirunelveli', 'Malegaon', 'Gaya', 'Jalgaon', 'Udaipur',
];

const investigators = [
  'Dr. Amit Sharma', 'Dr. Neha Patil', 'Dr. Rahul Mehta', 'Dr. Priya Krishnan',
  'Dr. Suresh Reddy', 'Dr. Kavita Rao', 'Dr. Arjun Das', 'Dr. Meera Shah',
  'Dr. Vikram Joshi', 'Dr. Anjali Desai', 'Dr. Rajesh Kumar', 'Dr. Sunita Singh',
  'Dr. Manoj Gupta', 'Dr. Deepika Agarwal', 'Dr. Sanjay Verma', 'Dr. Pooja Yadav',
  'Dr. Ashok Jain', 'Dr. Ritu Malhotra', 'Dr. Vivek Chopra', 'Dr. Shweta Kapoor',
  'Dr. Naveen Saxena', 'Dr. Archana Bhatia', 'Dr. Pankaj Mehta', 'Dr. Neelam Arora',
  'Dr. Rohit Goel', 'Dr. Swati Mittal', 'Dr. Anil Bansal', 'Dr. Kiran Agarwal',
  'Dr. Sandeep Khanna', 'Dr. Renu Sharma', 'Dr. Ajay Tiwari', 'Dr. Meena Joshi',
  'Dr. Rajiv Dubey', 'Dr. Seema Pandey', 'Dr. Vikas Choudhary', 'Dr. Anju Singh',
  'Dr. Manoj Yadav', 'Dr. Rupa Rathore', 'Dr. Sunil Mishra', 'Dr. Geeta Chauhan',
  'Dr. Arun Trivedi', 'Dr. Nisha Deshmukh', 'Dr. Pradeep Kulkarni', 'Dr. Shalini Rao',
  'Dr. Harish Nair', 'Dr. Kavita Iyer', 'Dr. Girish Menon', 'Dr. Latha Pillai',
  'Dr. Satish Nambiar', 'Dr. Radha Krishnan', 'Dr. Umesh Hegde', 'Dr. Sandhya Bhat',
  'Dr. Nagesh Pai', 'Dr. Sudha Shetty', 'Dr. Mahesh Kamath', 'Dr. Prema Bhat',
  'Dr. Raghunath Shenoy', 'Dr. Vaishali Acharya', 'Dr. Dinesh Bhandarkar', 'Dr. Rekha Shenoy',
  'Dr. Suresh Prabhu', 'Dr. Usha Nayak', 'Dr. Prakash Kamat', 'Dr. Meera Bhat',
  'Dr. Rajendra Hegde', 'Dr. Asha Pai', 'Dr. Venkatesh Bhat', 'Dr. Shobha Kamath',
  'Dr. Ganesh Nayak', 'Dr. Lalita Bhat', 'Dr. Subhash Hegde', 'Dr. Vandana Shenoy',
];

const facilityTypes = [
  'Research Center', 'Clinical Institute', 'Medical College', 'Research Hospital',
  'Neuro Institute', 'Immunology Center', 'Oncology Unit', 'Cardiology Hub', 'Trial Site',
];

// Mirrors getRiskLevel in src/utils/metrics.ts
function getRiskLevel(enrolled, target, overdueVisits) {
  const progress = target <= 0 ? 0 : Math.round((enrolled / target) * 100);
  if (progress < 50 || overdueVisits >= 5) return 'High';
  if (progress < 70 || overdueVisits >= 3) return 'Medium';
  return 'Low';
}

// --- 10 hand-crafted sites, preserved for the README demo script ---
const sites = [
  { id: 'SITE-001', studyId: 'ST-001', name: 'Mumbai Research Center', city: 'Mumbai', investigator: 'Dr. Amit Sharma', enrollment: { target: 100, enrolled: 82 }, openQueries: 4, overdueVisits: 1, riskLevel: 'Low' },
  { id: 'SITE-002', studyId: 'ST-001', name: 'Pune Clinical Institute', city: 'Pune', investigator: 'Dr. Neha Patil', enrollment: { target: 100, enrolled: 38 }, openQueries: 14, overdueVisits: 6, riskLevel: 'High' },
  { id: 'SITE-003', studyId: 'ST-002', name: 'Delhi Research Hospital', city: 'Delhi', investigator: 'Dr. Rahul Mehta', enrollment: { target: 80, enrolled: 64 }, openQueries: 8, overdueVisits: 2, riskLevel: 'Low' },
  { id: 'SITE-004', studyId: 'ST-002', name: 'Bangalore Medical College', city: 'Bangalore', investigator: 'Dr. Priya Krishnan', enrollment: { target: 75, enrolled: 45 }, openQueries: 10, overdueVisits: 4, riskLevel: 'Medium' },
  { id: 'SITE-005', studyId: 'ST-003', name: 'Chennai Neuro Institute', city: 'Chennai', investigator: 'Dr. Suresh Reddy', enrollment: { target: 60, enrolled: 52 }, openQueries: 3, overdueVisits: 0, riskLevel: 'Low' },
  { id: 'SITE-006', studyId: 'ST-003', name: 'Hyderabad Brain Research', city: 'Hyderabad', investigator: 'Dr. Kavita Rao', enrollment: { target: 65, enrolled: 28 }, openQueries: 12, overdueVisits: 7, riskLevel: 'High' },
  { id: 'SITE-007', studyId: 'ST-004', name: 'Kolkata Immunology Center', city: 'Kolkata', investigator: 'Dr. Arjun Das', enrollment: { target: 50, enrolled: 41 }, openQueries: 5, overdueVisits: 1, riskLevel: 'Low' },
  { id: 'SITE-008', studyId: 'ST-004', name: 'Ahmedabad Clinical Trials', city: 'Ahmedabad', investigator: 'Dr. Meera Shah', enrollment: { target: 55, enrolled: 22 }, openQueries: 16, overdueVisits: 8, riskLevel: 'High' },
  { id: 'SITE-009', studyId: 'ST-001', name: 'Nagpur Oncology Unit', city: 'Nagpur', investigator: 'Dr. Vikram Joshi', enrollment: { target: 90, enrolled: 67 }, openQueries: 6, overdueVisits: 2, riskLevel: 'Medium' },
  { id: 'SITE-010', studyId: 'ST-002', name: 'Surat Cardiology Hub', city: 'Surat', investigator: 'Dr. Anjali Desai', enrollment: { target: 85, enrolled: 55 }, openQueries: 7, overdueVisits: 3, riskLevel: 'Medium' },
];

// --- SITE-011 .. SITE-100, 25 sites per study ---
for (let i = 11; i <= 100; i++) {
  const studyId = studies[Math.floor((i - 1) / 25)].id;
  const target = intBetween(40, 120);
  const enrolled = Math.round(target * (0.1 + rand() * 0.85));
  const overdueVisits = rand() < 0.3 ? intBetween(5, 11) : intBetween(0, 4);
  const openQueries = rand() < 0.25 ? intBetween(8, 22) : intBetween(0, 9);

  sites.push({
    id: `SITE-${String(i).padStart(3, '0')}`,
    studyId,
    name: `${cities[i - 1]} ${pick(facilityTypes)}`,
    city: cities[i - 1],
    investigator: investigators[i - 1],
    enrollment: { target, enrolled },
    openQueries,
    overdueVisits,
    riskLevel: getRiskLevel(enrolled, target, overdueVisits),
  });
}

// --- issues + activity trail, denser on high-risk sites ---
const issueCatalog = [
  { type: 'Enrollment', severity: 'High', titles: ['Critical Enrollment Shortfall', 'Recruitment Site Closure Risk', 'Delayed Site Reporting', 'Protocol Deviation Cluster'] },
  { type: 'Enrollment', severity: 'Medium', titles: ['Enrollment Plateau', 'Screening Failure Spike', 'Consent Form Delays'] },
  { type: 'Data Query', severity: 'High', titles: ['Data Query Backlog', 'Data Integrity Concerns', 'Unresolved Query Accumulation'] },
  { type: 'Data Query', severity: 'Medium', titles: ['CRF Completion Delays', 'Source Document Discrepancies'] },
  { type: 'Visit', severity: 'High', titles: ['Overdue Visit Crisis', 'Critical Visit Window Misses'] },
  { type: 'Visit', severity: 'Medium', titles: ['Overdue Visit Follow-up', 'Missed Visit Pattern'] },
];

const issues = [];
const activities = [];
let issueCounter = 1;
let activityCounter = 1;

for (const site of sites) {
  const count = site.riskLevel === 'High' ? intBetween(2, 3) : site.riskLevel === 'Medium' ? intBetween(1, 2) : rand() < 0.4 ? 1 : 0;
  for (let j = 0; j < count; j++) {
    const template = pick(issueCatalog);
    const title = pick(template.titles);
    const createdAt = new Date(Date.UTC(2026, 10, intBetween(1, 30), intBetween(0, 23), intBetween(0, 59))).toISOString();
    const issueId = `ISS-${String(issueCounter++).padStart(3, '0')}`;

    issues.push({
      id: issueId,
      siteId: site.id,
      title,
      description: `${title} at ${site.name}. ${intBetween(3, 22)} items pending sponsor review.`,
      type: template.type,
      severity: template.severity,
      status: 'Open',
      createdAt,
    });

    activities.push({
      id: `ACT-${String(activityCounter++).padStart(3, '0')}`,
      siteId: site.id,
      issueId,
      action: 'Issue Created',
      description: `${title} issue opened`,
      timestamp: createdAt,
    });
  }
}

const data = { studies, sites, issues, activities };
writeFileSync(resolve(HERE, 'data.json'), `${JSON.stringify(data, null, 2)}\n`);

const byStudy = studies.map((s) => `${s.name}:${sites.filter((x) => x.studyId === s.id).length}`).join(' ');
console.log(`studies=${studies.length} sites=${sites.length} issues=${issues.length} activities=${activities.length}`);
console.log(`per study -> ${byStudy}`);

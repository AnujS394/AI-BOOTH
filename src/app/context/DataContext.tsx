import { createContext, useContext, useState, ReactNode } from 'react';

export interface Voter {
  id: string;
  fullName?: string;
  name?: string;
  age: string | number;
  gender: string;
  phone: string;
  email?: string;
  address: string;
  voterId: string;
  booth: string;
  occupation?: string;
  segment?: string;
  schemes?: string[];
  notes?: string;
  documents?: string[];
  status?: string;
  sentiment?: string;
  lastContact?: string;
  createdAt?: string;
  engagement?: number;
}

export interface Worker {
  id: string;
  fullName?: string;
  name?: string;
  phone: string;
  email?: string;
  role: string;
  assignedBooth?: string;
  booth?: string;
  address?: string;
  experience?: string;
  skills?: string[];
  availability?: string;
  documents?: string[];
  status?: string;
  createdAt?: string;
  tasksCompleted?: number;
  tasksAssigned?: number;
  visitsToday?: number;
  performance?: number;
  joiningDate?: string;
}

export interface Project {
  id: string;
  projectName?: string;
  name?: string;
  type: string;
  location: string;
  constituency?: string;
  budget: string;
  startDate: string;
  completionDate?: string;
  status: string;
  contractor?: string;
  beneficiaries?: string;
  description?: string;
  documents?: string[];
  createdAt?: string;
  progress?: number;
}

interface DataContextType {
  voters: Voter[];
  workers: Worker[];
  projects: Project[];
  addVoter: (voter: Voter) => void;
  addWorker: (worker: Worker) => void;
  addProject: (project: Project) => void;
  updateVoter: (id: string, data: Partial<Voter>) => void;
  updateWorker: (id: string, data: Partial<Worker>) => void;
  updateProject: (id: string, data: Partial<Project>) => void;
  deleteVoter: (id: string) => void;
  deleteWorker: (id: string) => void;
  deleteProject: (id: string) => void;
}

// Initial sample voters
const initialVoters: Voter[] = [
  {
    id: 'V1',
    name: 'Rajesh Kumar',
    age: 42,
    gender: 'Male',
    booth: 'Booth 001',
    occupation: 'Business Owner',
    segment: 'Business',
    schemes: ['PM-MUDRA', 'GST Benefit'],
    engagement: 85,
    phone: '+91 98765 43210',
    address: '123 Gandhi Nagar, Delhi',
    voterId: 'DL0123456789',
    status: 'Active',
    sentiment: 'Positive'
  },
  {
    id: 'V2',
    name: 'Priya Sharma',
    age: 28,
    gender: 'Female',
    booth: 'Booth 002',
    occupation: 'Teacher',
    segment: 'Youth',
    schemes: ['PM-Awas', 'LPG Subsidy'],
    engagement: 92,
    phone: '+91 98765 43211',
    address: '456 Nehru Park, Delhi',
    voterId: 'DL0123456790',
    status: 'Active',
    sentiment: 'Positive'
  },
  {
    id: 'V3',
    name: 'Mohan Singh',
    age: 55,
    gender: 'Male',
    booth: 'Booth 001',
    occupation: 'Farmer',
    segment: 'Farmer',
    schemes: ['PM-KISAN', 'Crop Insurance'],
    engagement: 78,
    phone: '+91 98765 43212',
    address: '789 Central Market, Delhi',
    voterId: 'DL0123456791',
    status: 'Active',
    sentiment: 'Neutral'
  },
];

// Initial sample workers
const initialWorkers: Worker[] = [
  {
    id: 'W1',
    name: 'Amit Verma',
    phone: '+91 98765 54321',
    email: 'amit.verma@campaign.in',
    role: 'Booth Agent',
    booth: 'Booth 001',
    status: 'Active',
    tasksCompleted: 45,
    tasksAssigned: 52,
    visitsToday: 12,
    performance: 92,
    joiningDate: 'Jan 2024',
    experience: '3 years',
    skills: ['Voter Outreach', 'Data Collection'],
    address: '123 Main Street, Delhi'
  },
  {
    id: 'W2',
    name: 'Sunita Reddy',
    phone: '+91 98765 54322',
    email: 'sunita.reddy@campaign.in',
    role: 'Field Coordinator',
    booth: 'Booth 002',
    status: 'Active',
    tasksCompleted: 62,
    tasksAssigned: 68,
    visitsToday: 18,
    performance: 88,
    joiningDate: 'Feb 2024',
    experience: '5 years',
    skills: ['Team Management', 'Community Engagement'],
    address: '456 Park Avenue, Delhi'
  },
  {
    id: 'W3',
    name: 'Rajiv Kumar',
    phone: '+91 98765 54323',
    email: 'rajiv.kumar@campaign.in',
    role: 'Social Media Manager',
    booth: 'All Booths',
    status: 'Active',
    tasksCompleted: 38,
    tasksAssigned: 41,
    visitsToday: 8,
    performance: 95,
    joiningDate: 'Mar 2024',
    experience: '2 years',
    skills: ['Social Media', 'Content Creation'],
    address: '789 Digital Hub, Delhi'
  },
];

// Initial sample projects
const initialProjects: Project[] = [
  {
    id: 'P1',
    name: 'Road Construction - Gandhi Nagar',
    type: 'Infrastructure',
    location: 'Gandhi Nagar, North Delhi',
    constituency: 'North Delhi',
    budget: '₹2.5 Crore',
    startDate: '2024-01-15',
    status: 'In Progress',
    progress: 65,
    contractor: 'ABC Construction Ltd',
    beneficiaries: '5000',
    description: 'Construction of 2km concrete road'
  },
  {
    id: 'P2',
    name: 'Primary School Renovation',
    type: 'Education',
    location: 'Nehru Park, North Delhi',
    constituency: 'North Delhi',
    budget: '₹1.2 Crore',
    startDate: '2024-02-01',
    status: 'In Progress',
    progress: 45,
    contractor: 'XYZ Builders',
    beneficiaries: '800',
    description: 'Complete renovation of government primary school'
  },
  {
    id: 'P3',
    name: 'Water Supply Pipeline',
    type: 'Utilities',
    location: 'Central Market, North Delhi',
    constituency: 'North Delhi',
    budget: '₹3.8 Crore',
    startDate: '2024-03-10',
    status: 'Completed',
    progress: 100,
    contractor: 'Metro Water Works',
    beneficiaries: '12000',
    description: 'Installation of new water supply pipeline network'
  },
];

const DataContext = createContext<DataContextType | undefined>(undefined);

export function DataProvider({ children }: { children: ReactNode }) {
  const [voters, setVoters] = useState<Voter[]>(initialVoters);
  const [workers, setWorkers] = useState<Worker[]>(initialWorkers);
  const [projects, setProjects] = useState<Project[]>(initialProjects);

  const addVoter = (voter: Voter) => {
    setVoters(prev => [voter, ...prev]);
  };

  const addWorker = (worker: Worker) => {
    setWorkers(prev => [worker, ...prev]);
  };

  const addProject = (project: Project) => {
    setProjects(prev => [project, ...prev]);
  };

  const updateVoter = (id: string, data: Partial<Voter>) => {
    setVoters(prev => prev.map(v => v.id === id ? { ...v, ...data } : v));
  };

  const updateWorker = (id: string, data: Partial<Worker>) => {
    setWorkers(prev => prev.map(w => w.id === id ? { ...w, ...data } : w));
  };

  const updateProject = (id: string, data: Partial<Project>) => {
    setProjects(prev => prev.map(p => p.id === id ? { ...p, ...data } : p));
  };

  const deleteVoter = (id: string) => {
    setVoters(prev => prev.filter(v => v.id !== id));
  };

  const deleteWorker = (id: string) => {
    setWorkers(prev => prev.filter(w => w.id !== id));
  };

  const deleteProject = (id: string) => {
    setProjects(prev => prev.filter(p => p.id !== id));
  };

  return (
    <DataContext.Provider
      value={{
        voters,
        workers,
        projects,
        addVoter,
        addWorker,
        addProject,
        updateVoter,
        updateWorker,
        updateProject,
        deleteVoter,
        deleteWorker,
        deleteProject,
      }}
    >
      {children}
    </DataContext.Provider>
  );
}

export function useData() {
  const context = useContext(DataContext);
  if (context === undefined) {
    throw new Error('useData must be used within a DataProvider');
  }
  return context;
}

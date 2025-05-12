
import React, { createContext, useContext, useState, useEffect } from "react";
import { toast } from "sonner";

export interface Patient {
  id: string;
  name: string;
  age: number;
  gender: "male" | "female" | "other";
  bloodType: string;
  fingerprint_id: string | null;
  phone?: string;
  email?: string;
  address?: string;
  emergency_contact?: string;
  medical_conditions?: string[];
  allergies?: string[];
  medications?: string[];
  last_visit?: string;
  created_at: string;
  hospital: string;
}

export interface MedicalReport {
  id: string;
  patient_id: string;
  doctor_name: string;
  hospital: string;
  date: string;
  diagnosis: string;
  treatment: string;
  notes?: string;
  follow_up?: string;
  attachments?: string[];
}

interface PatientContextType {
  patients: Patient[];
  reports: MedicalReport[];
  addPatient: (patient: Omit<Patient, "id" | "created_at">) => Promise<Patient>;
  getPatientById: (id: string) => Patient | undefined;
  searchPatients: (query: string) => Patient[];
  searchPatientByFingerprint: (fingerprintId: string) => Promise<Patient | null>;
  getPatientReports: (patientId: string) => MedicalReport[];
  addMedicalReport: (report: Omit<MedicalReport, "id">) => Promise<MedicalReport>;
  isLoading: boolean;
}

// Mock patient data
const MOCK_PATIENTS: Patient[] = [
  {
    id: "p1",
    name: "John Smith",
    age: 45,
    gender: "male",
    bloodType: "O+",
    fingerprint_id: "fp_12345",
    phone: "555-123-4567",
    email: "john.smith@example.com",
    address: "123 Main St, City",
    emergency_contact: "Jane Smith (Wife) 555-987-6543",
    medical_conditions: ["Hypertension", "Diabetes Type 2"],
    allergies: ["Penicillin"],
    medications: ["Metformin", "Lisinopril"],
    last_visit: "2025-04-15",
    created_at: "2023-06-10",
    hospital: "City General Hospital"
  },
  {
    id: "p2",
    name: "Sarah Johnson",
    age: 32,
    gender: "female",
    bloodType: "A-",
    fingerprint_id: "fp_23456",
    phone: "555-234-5678",
    email: "sarah.j@example.com",
    address: "456 Oak Ave, Town",
    emergency_contact: "Robert Johnson (Husband) 555-876-5432",
    medical_conditions: ["Asthma"],
    allergies: ["Latex", "Shellfish"],
    medications: ["Albuterol"],
    last_visit: "2025-05-02",
    created_at: "2024-01-15",
    hospital: "Memorial Medical Center"
  },
  {
    id: "p3",
    name: "Miguel Rodriguez",
    age: 28,
    gender: "male",
    bloodType: "B+",
    fingerprint_id: "fp_34567",
    phone: "555-345-6789",
    address: "789 Pine St, Village",
    medical_conditions: ["None"],
    allergies: [],
    last_visit: "2025-04-22",
    created_at: "2024-03-20",
    hospital: "City General Hospital"
  },
  {
    id: "p4",
    name: "Emily Chen",
    age: 65,
    gender: "female",
    bloodType: "AB+",
    fingerprint_id: "fp_45678",
    phone: "555-456-7890",
    email: "e.chen@example.com",
    address: "101 River Rd, County",
    emergency_contact: "Michael Chen (Son) 555-765-4321",
    medical_conditions: ["Arthritis", "Glaucoma"],
    allergies: ["Sulfa drugs"],
    medications: ["Timolol", "Ibuprofen"],
    last_visit: "2025-03-12",
    created_at: "2022-11-05",
    hospital: "Memorial Medical Center"
  },
  {
    id: "p5",
    name: "James Wilson",
    age: 52,
    gender: "male",
    bloodType: "O-",
    fingerprint_id: "fp_56789",
    phone: "555-567-8901",
    address: "202 Lake St, State",
    medical_conditions: ["Coronary Heart Disease"],
    allergies: ["Aspirin"],
    medications: ["Atorvastatin", "Clopidogrel"],
    last_visit: "2025-05-08",
    created_at: "2023-09-18",
    hospital: "City General Hospital"
  }
];

// Mock medical reports
const MOCK_REPORTS: MedicalReport[] = [
  {
    id: "r1",
    patient_id: "p1",
    doctor_name: "Dr. Robert Brown",
    hospital: "City General Hospital",
    date: "2025-04-15",
    diagnosis: "Uncontrolled Type 2 Diabetes",
    treatment: "Adjusted Metformin dosage to 1000mg twice daily",
    notes: "Blood sugar levels consistently high. Patient reports not following diet plan.",
    follow_up: "2025-05-15"
  },
  {
    id: "r2",
    patient_id: "p1",
    doctor_name: "Dr. Maria Garcia",
    hospital: "City General Hospital",
    date: "2025-01-22",
    diagnosis: "Hypertension - Routine Checkup",
    treatment: "Continue Lisinopril 10mg daily",
    notes: "Blood pressure reading: 138/88. Slight improvement from last visit."
  },
  {
    id: "r3",
    patient_id: "p2",
    doctor_name: "Dr. James Wilson",
    hospital: "Memorial Medical Center",
    date: "2025-05-02",
    diagnosis: "Acute Asthma Attack",
    treatment: "Prescribed emergency inhaler. Continue daily maintenance inhaler.",
    notes: "Attack triggered by exposure to pollen. Patient advised to stay indoors during high pollen days.",
    follow_up: "2025-06-02"
  },
  {
    id: "r4",
    patient_id: "p4",
    doctor_name: "Dr. Sarah Chen",
    hospital: "Memorial Medical Center",
    date: "2025-03-12",
    diagnosis: "Glaucoma Progression",
    treatment: "Increased Timolol dosage to twice daily",
    notes: "Intraocular pressure increased since last visit. Discussed potential surgical options if medication doesn't control progression.",
    follow_up: "2025-04-12"
  },
  {
    id: "r5",
    patient_id: "p5",
    doctor_name: "Dr. Robert Brown",
    hospital: "City General Hospital",
    date: "2025-05-08",
    diagnosis: "Stable Coronary Heart Disease",
    treatment: "Continue current medication regimen",
    notes: "EKG shows no changes. Patient reports improved exercise tolerance.",
    follow_up: "2025-08-08"
  }
];

const PatientContext = createContext<PatientContextType | undefined>(undefined);

export const PatientProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [patients, setPatients] = useState<Patient[]>([]);
  const [reports, setReports] = useState<MedicalReport[]>([]);
  const [isLoading, setIsLoading] = useState<boolean>(true);

  useEffect(() => {
    const loadData = async () => {
      try {
        // Simulate API call delay
        await new Promise(resolve => setTimeout(resolve, 1000));
        setPatients(MOCK_PATIENTS);
        setReports(MOCK_REPORTS);
      } catch (error) {
        console.error("Error loading patient data:", error);
        toast.error("Failed to load patient data");
      } finally {
        setIsLoading(false);
      }
    };

    loadData();
  }, []);

  const addPatient = async (patientData: Omit<Patient, "id" | "created_at">): Promise<Patient> => {
    setIsLoading(true);
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      const newPatient: Patient = {
        ...patientData,
        id: `p${patients.length + 1}`,
        created_at: new Date().toISOString().split("T")[0]
      };
      
      setPatients(prev => [...prev, newPatient]);
      toast.success(`Patient ${newPatient.name} registered successfully`);
      return newPatient;
    } catch (error) {
      console.error("Error adding patient:", error);
      toast.error("Failed to register patient");
      throw error;
    } finally {
      setIsLoading(false);
    }
  };

  const getPatientById = (id: string): Patient | undefined => {
    return patients.find(patient => patient.id === id);
  };

  const searchPatients = (query: string): Patient[] => {
    const lowerQuery = query.toLowerCase();
    return patients.filter(
      patient => 
        patient.name.toLowerCase().includes(lowerQuery) ||
        patient.id.toLowerCase().includes(lowerQuery) ||
        patient.email?.toLowerCase().includes(lowerQuery) ||
        patient.phone?.toLowerCase().includes(lowerQuery)
    );
  };

  const searchPatientByFingerprint = async (fingerprintId: string): Promise<Patient | null> => {
    setIsLoading(true);
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1500));
      
      const foundPatient = patients.find(p => p.fingerprint_id === fingerprintId);
      if (foundPatient) {
        toast.success(`Patient identified: ${foundPatient.name}`);
        return foundPatient;
      } else {
        toast.error("No patient found with this fingerprint");
        return null;
      }
    } catch (error) {
      console.error("Error searching by fingerprint:", error);
      toast.error("Failed to search by fingerprint");
      return null;
    } finally {
      setIsLoading(false);
    }
  };

  const getPatientReports = (patientId: string): MedicalReport[] => {
    return reports.filter(report => report.patient_id === patientId);
  };

  const addMedicalReport = async (reportData: Omit<MedicalReport, "id">): Promise<MedicalReport> => {
    setIsLoading(true);
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      const newReport: MedicalReport = {
        ...reportData,
        id: `r${reports.length + 1}`
      };
      
      setReports(prev => [...prev, newReport]);
      toast.success("Medical report added successfully");
      return newReport;
    } catch (error) {
      console.error("Error adding medical report:", error);
      toast.error("Failed to add medical report");
      throw error;
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <PatientContext.Provider
      value={{
        patients,
        reports,
        addPatient,
        getPatientById,
        searchPatients,
        searchPatientByFingerprint,
        getPatientReports,
        addMedicalReport,
        isLoading
      }}
    >
      {children}
    </PatientContext.Provider>
  );
};

export const usePatients = () => {
  const context = useContext(PatientContext);
  if (context === undefined) {
    throw new Error("usePatients must be used within a PatientProvider");
  }
  return context;
};

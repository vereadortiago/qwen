export interface User {
  id: string;
  name: string;
  email: string;
  role: 'admin' | 'consultant' | 'assistant' | 'intern' | 'finance' | 'legal';
  avatar?: string;
  lastAccess?: Date;
  modules: string[];
}

export interface Client {
  id: string;
  type: 'pf' | 'pj';
  // Pessoa Física
  name?: string;
  cpf?: string;
  rg?: string;
  birthDate?: string;
  cnhNumber?: string;
  cnhCategory?: string;
  cnhValidity?: string;
  cnhPoints?: number;
  cnhStatus?: 'active' | 'suspended' | 'canceled' | 'expired';
  // Pessoa Jurídica
  companyName?: string;
  tradeName?: string;
  cnpj?: string;
  stateRegistration?: string;
  responsible?: string;
  vehicleCount?: number;
  driverCount?: number;
  plan?: string;
  monthlyValue?: number;
  // Comum
  phone: string;
  whatsapp: string;
  email: string;
  address: Address;
  observations?: string;
  documents: Document[];
  services: Service[];
  financialHistory: FinancialRecord[];
  timeline: TimelineItem[];
  status: 'active' | 'inactive' | 'pending';
  createdAt: Date;
  updatedAt: Date;
}

export interface Address {
  street: string;
  number: string;
  complement?: string;
  neighborhood: string;
  city: string;
  state: string;
  zipCode: string;
}

export interface Document {
  id: string;
  name: string;
  type: string;
  url: string;
  uploadedAt: Date;
  uploadedBy: string;
}

export interface Service {
  id: string;
  name: string;
  category: string;
  value: number;
  status: 'open' | 'in_progress' | 'pending' | 'completed' | 'canceled';
  dueDate?: string;
  completedDate?: string;
  responsible: string;
  module: string;
}

export interface Vehicle {
  id: string;
  plate: string;
  renavam: string;
  chassis: string;
  model: string;
  brand: string;
  year: number;
  color: string;
  type: string;
  owner: string;
  clientId?: string;
  companyId?: string;
  crlv: string;
  licensing: string;
  insurance?: string;
  antt?: string;
  documentStatus: 'ok' | 'warning' | 'expired';
  fines: Fine[];
  responsibleDriver?: string;
  observations?: string;
  nextReview?: string;
}

export interface Fine {
  id: string;
  type: 'administrative' | 'judicial';
  infractionNumber: string;
  authority: string;
  infractionDate: string;
  notificationDate: string;
  defenseDeadline: string;
  infraction: string;
  ctbArticle: string;
  value: number;
  points: number;
  vehicleId: string;
  driver?: string;
  clientId: string;
  phase: 'preliminary' | 'jari' | 'cetran' | 'extraordinary' | 'judicial';
  status: 'analysis' | 'filed' | 'approved' | 'denied' | 'expired';
  documents: Document[];
  defense?: string;
  observations?: string;
  // Judicial specific
  processNumber?: string;
  court?: string;
  parties?: string;
  causeValue?: number;
  lawyer?: string;
}

export interface CNHSuspension {
  id: string;
  clientId: string;
  cnhNumber: string;
  category: string;
  points: number;
  reason: string;
  notificationDate: string;
  defenseDeadline: string;
  authority: string;
  phase: 'preliminary' | 'jari' | 'cetran' | 'judicial';
  status: 'open' | 'in_progress' | 'completed' | 'canceled';
  documents: Document[];
  defense?: string;
  observations?: string;
  timeline: TimelineItem[];
}

export interface CNHCassation {
  id: string;
  clientId: string;
  cnhNumber: string;
  reason: string;
  notificationDate: string;
  deadline: string;
  authority: string;
  phase: 'preliminary' | 'jari' | 'cetran' | 'judicial';
  status: 'open' | 'in_progress' | 'completed' | 'canceled';
  documents: Document[];
  defense?: string;
  observations?: string;
  timeline: TimelineItem[];
}

export interface CNHRenewal {
  id: string;
  clientId: string;
  cnhNumber: string;
  category: string;
  validity: string;
  requiredExams: string[];
  clinic?: string;
  examDate?: string;
  status: 'pending' | 'scheduled' | 'in_progress' | 'completed';
  chargedValue: number;
  paymentMethod?: string;
  observations?: string;
}

export interface Appointment {
  id: string;
  clientId: string;
  type: 'medical_exam' | 'psychological_exam' | 'test' | 'in_person' | 'online' | 'return' | 'document_consultation';
  date: string;
  time: string;
  location: string;
  professional?: string;
  clinic?: string;
  status: 'scheduled' | 'confirmed' | 'completed' | 'canceled' | 'no_show';
  requiredDocuments: string[];
  observations?: string;
}

export interface Company {
  id: string;
  companyName: string;
  cnpj: string;
  responsible: string;
  contact: string;
  address: Address;
  plan: string;
  monthlyValue: number;
  status: 'active' | 'inactive' | 'pending';
  vehicles: Vehicle[];
  drivers: Driver[];
}

export interface Driver {
  id: string;
  name: string;
  cpf: string;
  cnh: string;
  category: string;
  cnhValidity: string;
  ear: boolean;
  points: number;
  status: 'active' | 'suspended' | 'canceled';
  documents: Document[];
  observations?: string;
  companyId: string;
}

export interface FinancialRecord {
  id: string;
  clientId: string;
  service: string;
  value: number;
  paymentMethod: 'cash' | 'pix' | 'debit' | 'credit' | 'boleto' | 'check';
  dueDate: string;
  paymentDate?: string;
  status: 'paid' | 'pending' | 'overdue' | 'canceled';
  category: 'revenue' | 'expense';
  observations?: string;
}

export interface TimelineItem {
  id: string;
  date: Date;
  time: string;
  user: string;
  type: 'service' | 'payment' | 'document' | 'appointment' | 'fine' | 'cnh' | 'vehicle' | 'note';
  module: string;
  service?: string;
  subject: string;
  description: string;
  status?: string;
  value?: number;
  paymentDate?: string;
  paymentType?: string;
  attachments?: Document[];
  observations?: string;
}

export interface ServiceCatalog {
  id: string;
  code: string;
  name: string;
  category: string;
  defaultValue: number;
  minValue: number;
  averageTime: string;
  description: string;
  status: 'active' | 'inactive';
}

export interface Plan {
  id: string;
  name: string;
  vehicleLimit: number;
  includedServices: string[];
  monthlyValue: number;
  benefits: string[];
  status: 'active' | 'inactive';
}

export interface Partner {
  id: string;
  name: string;
  type: 'clinic' | 'dispatcher' | 'lawyer' | 'accountant' | 'transport' | 'commercial';
  contact: string;
  city: string;
  services: string[];
  commission: number;
  status: 'active' | 'inactive';
  observations?: string;
}

export interface Integration {
  id: string;
  name: string;
  description: string;
  status: 'connected' | 'pending' | 'development' | 'error';
  config?: Record<string, unknown>;
}

export interface ChatMessage {
  id: string;
  role: 'user' | 'assistant' | 'system';
  content: string;
  timestamp: Date;
  attachments?: Document[];
}

export interface DashboardStats {
  totalClients: number;
  activeClients: number;
  finesInProgress: number;
  suspendedCNH: number;
  canceledCNH: number;
  monthlyRevenue: number;
  processesExpiring: number;
  todayAppointments: number;
  successRate: number;
}

export interface Notification {
  id: string;
  title: string;
  message: string;
  type: 'info' | 'warning' | 'error' | 'success';
  read: boolean;
  createdAt: Date;
  link?: string;
}

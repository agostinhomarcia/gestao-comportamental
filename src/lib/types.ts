import {
  UserRole,
  QuestionType,
  Frequency,
  SubscriptionStatus,
} from "@prisma/client";

export interface Company {
  id: string;
  name: string;
  slug: string;
  logo?: string;
  primaryColor: string;
  secondaryColor: string;
  apiKey: string;
  createdAt: Date;
  updatedAt: Date;
}

export interface User {
  id: string;
  email: string;
  name: string;
  role: UserRole;
  avatar?: string;
  isActive: boolean;
  companyId: string;
  company: Company;
  createdAt: Date;
  updatedAt: Date;
}

export interface Question {
  id: string;
  text: string;
  type: QuestionType;
  options: string[];
  isRequired: boolean;
  order: number;
  createdAt: Date;
}

export interface Questionnaire {
  id: string;
  title: string;
  description?: string;
  isActive: boolean;
  frequency: Frequency;
  nextSendDate?: Date;
  companyId: string;
  company: Company;
  createdById: string;
  createdBy: User;
  questions: Question[];
  responses: Response[];
  createdAt: Date;
  updatedAt: Date;
}

export interface Response {
  id: string;
  answer: string;
  userId: string;
  user: User;
  questionId: string;
  question: Question;
  questionnaireId: string;
  questionnaire: Questionnaire;
  createdAt: Date;
}

export interface Plan {
  id: string;
  name: string;
  description: string;
  price: number;
  maxUsers: number;
  features: string[];
  isActive: boolean;
  companyId: string;
  company: Company;
  createdAt: Date;
}

export interface Subscription {
  id: string;
  status: SubscriptionStatus;
  startDate: Date;
  endDate?: Date;
  companyId: string;
  company: Company;
  planId: string;
  plan: Plan;
  createdAt: Date;
  updatedAt: Date;
}

// NextAuth types
declare module "next-auth" {
  interface User {
    id: string;
    email: string;
    name: string;
    role: UserRole;
    companyId: string;
    company: Company;
  }

  interface Session {
    user: User;
  }
}

declare module "next-auth/jwt" {
  interface JWT {
    role: UserRole;
    companyId: string;
    company: Company;
  }
}


export interface Applicant {
  name: string;
  email: string;
  telephone: string;
  totalLoan: string;
}

export interface Loan {
  id: string;
  amount: string;
  maturityDate: string;
  status: 'pending' | 'active';
  applicant: Partial<Applicant>;
  createdAt: string;
}

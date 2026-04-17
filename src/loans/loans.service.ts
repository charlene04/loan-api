import { Injectable } from '@nestjs/common';
import loansData from '../data/loans.json';
import { Loan } from './interfaces/loan.interface';
import { Role } from '../common/enums/role.enum';

@Injectable()
export class LoansService {
  private loans: Loan[] = loansData as Loan[];

  findAll(role: Role, status?: string): Partial<Loan>[] {
    let filtered = this.loans;

    if (status) {
      filtered = filtered.filter((loan) => loan.status === status);
    }

    return filtered.map((loan) => {
      if (role === Role.STAFF) {
        // eslint-disable-next-line @typescript-eslint/no-unused-vars
        const { totalLoan, ...rest } = loan.applicant;

        return {
          ...loan,
          applicant: rest,
        };
      }

      return loan;
    });
  }

  findUserLoans(email: string): { loans: Loan[] } {
    const loans = this.loans.filter((loan) => loan.applicant.email === email);

    return { loans };
  }

  findExpiredLoans(): Loan[] {
    const now = new Date();

    return this.loans.filter((loan) => new Date(loan.maturityDate) < now);
  }

  deleteLoan(id: string): { message: string } {
    this.loans = this.loans.filter((loan) => loan.id !== id);

    return { message: 'Loan deleted successfully' };
  }
}

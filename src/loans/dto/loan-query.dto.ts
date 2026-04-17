import { IsIn, IsOptional } from 'class-validator';

export class LoanQueryDto {
  @IsOptional()
  @IsIn(['pending', 'active'])
  status?: 'pending' | 'active';
}

/* eslint-disable @typescript-eslint/no-unsafe-call */
import {
  Controller,
  Get,
  Query,
  Param,
  Delete,
  UseGuards,
  Req,
} from '@nestjs/common';
import { LoansService } from './loans.service';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { RolesGuard } from '../auth/guards/roles.guard';
import { Roles } from '../auth/decorators/roles.decorator';
import { Role } from '../common/enums/role.enum';
import { LoanQueryDto } from './dto/loan-query.dto';

@Controller()
@UseGuards(JwtAuthGuard, RolesGuard)
export class LoansController {
  constructor(private readonly loansService: LoansService) {}

  @Get('loans')
  getLoans(@Req() req, @Query() query: LoanQueryDto) {
    return this.loansService.findAll(req.user.role, query.status);
  }

  @Get('loans/:email/get')
  getUserLoans(@Param('email') email: string) {
    return this.loansService.findUserLoans(email);
  }

  @Get('loans/expired')
  getExpiredLoans() {
    return this.loansService.findExpiredLoans();
  }

  @Delete('loan/:id/delete')
  @Roles(Role.SUPER_ADMIN)
  deleteLoan(@Param('id') id: string) {
    return this.loansService.deleteLoan(id);
  }
}

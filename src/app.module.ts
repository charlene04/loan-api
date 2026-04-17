import { Module } from '@nestjs/common';
import { AuthModule } from './auth/auth.module';
import { LoansModule } from './loans/laons.module';

@Module({
  imports: [AuthModule, LoansModule],
})
export class AppModule {}

import { Module } from '@nestjs/common';
import { AuthModule } from './auth/auth.module';
import { LoansModule } from './loans/laons.module';
import { APP_GUARD } from '@nestjs/core';
import { RolesGuard } from './auth/guards/roles.guard';

@Module({
  imports: [AuthModule, LoansModule],
  providers: [
    {
      provide: APP_GUARD,
      useClass: RolesGuard,
    },
  ],
})
export class AppModule {}

import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { PayrollService } from './payroll.service';
import { PayrollController } from './payroll.controller';
import { PayrollRun } from './payroll-run.entity';
import { PayrollEntry } from './payroll-entry.entity';
import { EmployeesModule } from '../employees/employees.module';

@Module({
  imports: [
    TypeOrmModule.forFeature([PayrollRun, PayrollEntry]),
    EmployeesModule,
  ],
  providers: [PayrollService],
  controllers: [PayrollController],
})
export class PayrollModule {}
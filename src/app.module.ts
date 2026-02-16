import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Employee } from './employees/employee.entity';
import { PayrollRun } from './payroll/payroll-run.entity';
import { PayrollEntry } from './payroll/payroll-entry.entity';
import { EmployeesModule } from './employees/employees.module';
import { PayrollModule } from './payroll/payroll.module';
import { EmployeesModule } from './employees/employees.module';
import { PayrollModule } from './payroll/payroll.module';
import { PdfModule } from './pdf/pdf.module';

@Module({
  imports: [
    TypeOrmModule.forRoot({
      type: 'postgres',
      host: 'localhost',
      port: 5432,
      username: 'postgres', 
      password: 'rakib123', 
      database: 'payroll_db',
      entities: [Employee, PayrollRun, PayrollEntry],
      synchronize: true, 
    }),
    EmployeesModule,
    PayrollModule,
    PdfModule,
  ],
})
export class AppModule {}
import { Entity, Column, PrimaryGeneratedColumn, ManyToOne } from 'typeorm';
import { Employee } from '../employees/employee.entity';
import { PayrollRun } from './payroll-run.entity';

@Entity()
export class PayrollEntry {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @ManyToOne(() => Employee)
  employee: Employee;

  @ManyToOne(() => PayrollRun, run => run.entries)
  payrollRun: PayrollRun;

  @Column('decimal', { precision: 10, scale: 2 })
  grossPay: number;

  @Column('decimal', { precision: 10, scale: 2 })
  taxDeducted: number;

  @Column('decimal', { precision: 10, scale: 2 })
  netPay: number;

  @Column('decimal', { precision: 10, scale: 2, nullable: true })
  hoursWorked?: number; // for hourly employees

  @Column({ default: 'pending' })
  status: 'pending' | 'processed';
}
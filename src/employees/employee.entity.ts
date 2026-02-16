import { Entity, Column, PrimaryGeneratedColumn, OneToMany } from 'typeorm';
import { PayrollEntry } from '../payroll/payroll-entry.entity';

@Entity()
export class Employee {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({ unique: true })
  employeeId: string; // Company's internal ID (e.g., EMP001)

  @Column()
  name: string;

  @Column()
  salaryType: 'hourly' | 'salary';

  @Column('decimal', { precision: 10, scale: 2 })
  rate: number; // hourly rate OR monthly salary

  @Column({ default: 'active' })
  status: 'active' | 'inactive';

  @OneToMany(() => PayrollEntry, entry => entry.employee)
  payrollEntries: PayrollEntry[];
}
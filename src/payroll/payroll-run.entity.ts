import { Entity, Column, PrimaryGeneratedColumn, OneToMany } from 'typeorm';
import { PayrollEntry } from './payroll-entry.entity';

@Entity()
export class PayrollRun {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column()
  month: number; // 1-12

  @Column()
  year: number;

  @Column({ default: 'draft' })
  status: 'draft' | 'finalized';

  @OneToMany(() => PayrollEntry, entry => entry.payrollRun)
  entries: PayrollEntry[];
}
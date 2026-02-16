import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { PayrollRun } from './payroll-run.entity';
import { PayrollEntry } from './payroll-entry.entity';
import { EmployeesService } from '../employees/employees.service';

@Injectable()
export class PayrollService {
  constructor(
    @InjectRepository(PayrollRun)
    private payrollRunRepository: Repository<PayrollRun>,
    @InjectRepository(PayrollEntry)
    private payrollEntryRepository: Repository<PayrollEntry>,
    private employeesService: EmployeesService,
  ) {}

  // SIMPLIFIED TAX: Flat 10% tax on anything above 300,000/month
  // In reality, Bangladesh has progressive slabs - we'll make it more accurate later
  calculateTax(grossPay: number): number {
    const monthlyThreshold = 300000; // Simplified threshold
    if (grossPay <= monthlyThreshold) return 0;
    return (grossPay - monthlyThreshold) * 0.10; // 10% on excess
  }

  // Calculate pay for hourly employee
  calculateHourlyPay(hours: number, rate: number): number {
    const regularHours = Math.min(hours, 48); // 48 hours/week max regular
    const overtimeHours = Math.max(0, hours - 48);
    const regularPay = regularHours * rate;
    const overtimePay = overtimeHours * (rate * 2); // Double for OT
    return regularPay + overtimePay;
  }

  async runPayroll(month: number, year: number): Promise<PayrollRun> {
    // 1. Create a new payroll run
    const payrollRun = await this.payrollRunRepository.save({
      month,
      year,
      status: 'draft',
    });

    // 2. Get all active employees
    const employees = await this.employeesService.findAll();

    // 3. Calculate pay for each employee
    for (const employee of employees) {
      let grossPay = 0;
      let hoursWorked = null;

      if (employee.salaryType === 'salary') {
        // Salaried: monthly salary
        grossPay = Number(employee.rate);
      } else {
        // Hourly: For MVP, assume 40 hours/week × 4 weeks = 160 hours/month
        // Later we'll make this configurable
        hoursWorked = 160;
        grossPay = this.calculateHourlyPay(hoursWorked, Number(employee.rate));
      }

      // Calculate tax (simplified)
      const tax = this.calculateTax(grossPay);
      const netPay = grossPay - tax;

      // Create payroll entry
      await this.payrollEntryRepository.save({
        employee,
        payrollRun,
        grossPay,
        taxDeducted: tax,
        netPay,
        hoursWorked,
        status: 'processed',
      });
    }

    return this.payrollRunRepository.findOne({
      where: { id: payrollRun.id },
      relations: ['entries', 'entries.employee'],
    });
  }

  async getPayrollRuns(): Promise<PayrollRun[]> {
    return this.payrollRunRepository.find({
      relations: ['entries', 'entries.employee'],
      order: { year: 'DESC', month: 'DESC' },
    });
  }

  async getPayslip(runId: string, employeeId: string): Promise<PayrollEntry> {
    return this.payrollEntryRepository.findOne({
      where: {
        payrollRun: { id: runId },
        employee: { id: employeeId },
      },
      relations: ['employee', 'payrollRun'],
    });
  }
}
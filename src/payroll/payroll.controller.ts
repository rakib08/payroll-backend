import { Res } from '@nestjs/common';
import { Response } from 'express';
import { PdfService } from '../pdf/pdf.service';

// Add to constructor:
// private readonly pdfService: PdfService

@Get('payslip/:runId/:employeeId/pdf')
async downloadPayslip(
  @Param('runId') runId: string,
  @Param('employeeId') employeeId: string,
  @Res() res: Response,
) {
  const entry = await this.payrollService.getPayslip(runId, employeeId);
  const pdfBuffer = await this.pdfService.generatePayslip(entry);
  
  res.set({
    'Content-Type': 'application/pdf',
    'Content-Disposition': `attachment; filename=payslip-${entry.employee.employeeId}-${entry.payrollRun.month}-${entry.payrollRun.year}.pdf`,
    'Content-Length': pdfBuffer.length,
  });
  
  res.send(pdfBuffer);
}
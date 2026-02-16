import { Injectable } from '@nestjs/common';
import * as PDFDocument from 'pdfkit';

@Injectable()
export class PdfService {
  async generatePayslip(entry: any): Promise<Buffer> {
    return new Promise((resolve) => {
      const doc = new PDFDocument({ size: 'A4', margin: 50 });
      const buffers = [];

      doc.on('data', buffers.push.bind(buffers));
      doc.on('end', () => resolve(Buffer.concat(buffers)));

      // Header
      doc.fontSize(20).text('Pay Slip', { align: 'center' });
      doc.moveDown();

      // Company 
      doc.fontSize(12).text('ABC Company Ltd.'); //hardcoded for MVP
      doc.text('123 Business Road, Dhaka');
      doc.moveDown();

      // Employee details
      doc.fontSize(10).text(`Employee ID: ${entry.employee.employeeId}`);
      doc.text(`Name: ${entry.employee.name}`);
      doc.text(`Month: ${entry.payrollRun.month}/${entry.payrollRun.year}`);
      doc.moveDown();

      // Table headers
      const tableTop = doc.y;
      doc.font('Helvetica-Bold');
      doc.text('Earnings', 50, tableTop);
      doc.text('Amount (BDT)', 250, tableTop);
      doc.text('Deductions', 350, tableTop);
      doc.text('Amount (BDT)', 500, tableTop);

      // Table rows
      doc.font('Helvetica');
      let y = tableTop + 25;

      // Earnings
      doc.text('Gross Pay', 50, y);
      doc.text(entry.grossPay.toFixed(2), 250, y);

      // Deductions
      doc.text('Tax (TDS)', 350, y);
      doc.text(entry.taxDeducted.toFixed(2), 500, y);

      y += 25;
      if (entry.hoursWorked) {
        doc.text(`Hours Worked: ${entry.hoursWorked}`, 50, y);
        y += 20;
      }

      // Total line
      y += 10;
      doc.font('Helvetica-Bold');
      doc.text('Net Pay:', 50, y);
      doc.font('Helvetica').text(`${entry.netPay.toFixed(2)} BDT`, 150, y);

      doc.end();
    });
  }
}
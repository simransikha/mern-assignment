import csv from 'csvtojson';
import XLSX from 'xlsx';
import path from 'path';

export const parseFile = async (filePath, originalName) => {
  const ext = path.extname(originalName).toLowerCase(); // .csv .xlsx .xls
  if (ext === '.csv') {
    const rows = await csv().fromFile(filePath);
    return rows;
  } else if (ext === '.xlsx' || ext === '.xls') {
    const wb = XLSX.readFile(filePath);
    const ws = wb.Sheets[wb.SheetNames[0]];
    const rows = XLSX.utils.sheet_to_json(ws);
    return rows;
  } else {
    throw new Error('Unsupported file type');
  }
};

// Validate row shape
export const validateRows = (rows) => {
  const cleaned = [];
  for (const r of rows) {
    const firstName = (r.FirstName || r.firstname || r.first_name || '').toString().trim();
    const phone = (r.Phone || r.phone || '').toString().trim();
    const notes = (r.Notes || r.notes || '').toString().trim();
    if (!firstName || !phone) continue; // skip invalid rows
    cleaned.push({ firstName, phone, notes });
  }
  if (!cleaned.length) throw new Error('No valid rows found (need FirstName, Phone, Notes)');
  return cleaned;
};

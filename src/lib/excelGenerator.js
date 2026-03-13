import * as XLSX from 'xlsx';

export const generateExcelFile = ({ excelData, companyInfo }) => {
  const worksheet = XLSX.utils.json_to_sheet(excelData);
  const workbook = XLSX.utils.book_new();
  XLSX.utils.book_append_sheet(workbook, worksheet, 'Lista de Precios');

  const today = new Date().toLocaleDateString('es-ES').replace(/\//g, '-');
  const fileName = `Lista_Precios_${companyInfo.name}_${today}.xlsx`;

  XLSX.writeFile(workbook, fileName);
};
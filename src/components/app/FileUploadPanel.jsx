import React from 'react';
import { motion } from 'framer-motion';
import { Upload, FileSpreadsheet, AlertCircle } from 'lucide-react';
import { Card } from '@/components/ui/card';

const FileUploadPanel = ({ onFileUpload, excelData }) => {
  return (
    <motion.div
      initial={{ opacity: 0, x: -20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ delay: 0.1 }}
    >
      <Card className="p-6 bg-white/5 backdrop-blur-lg border-white/10 h-full flex flex-col">
        <div className="flex items-center gap-3 mb-4">
          <Upload className="w-5 h-5 text-primary-brand" />
          <h2 className="text-xl font-semibold text-white">1. Cargar Excel</h2>
        </div>
        
        <div className="flex-grow flex flex-col justify-center space-y-4">
          <div className="border-2 border-dashed border-primary-brand/50 rounded-lg p-6 text-center hover:border-primary-brand transition-colors">
            <input
              type="file"
              accept=".xlsx,.xls"
              onChange={onFileUpload}
              className="hidden"
              id="excel-upload"
            />
            <label htmlFor="excel-upload" className="cursor-pointer">
              <FileSpreadsheet className="w-12 h-12 text-primary-brand mx-auto mb-3" />
              <p className="text-white font-medium">Seleccionar archivo Excel</p>
              <p className="text-gray-400 text-sm mt-1">Formatos: .xlsx, .xls</p>
            </label>
          </div>

          <div className="bg-primary-brand/10 border border-primary-brand/20 rounded-lg p-3 text-xs text-primary-brand">
            <div className="flex items-start gap-2">
              <AlertCircle className="w-4 h-4 mt-0.5 flex-shrink-0" />
              <div>
                <p className="font-bold mb-1">Estructura del Excel:</p>
                <p>• Títulos de categoría (ej: "ALAMBRES") en su propia fila.</p>
                <p>• Bloques de productos con encabezados: <code className="bg-primary-brand/20 px-1 rounded">CODIGO</code>, <code className="bg-primary-brand/20 px-1 rounded">DESCRIPCION</code>, etc.</p>
              </div>
            </div>
          </div>
          
          {excelData.length > 0 && (
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="bg-green-500/20 border border-green-500/30 rounded-lg p-3 text-center"
            >
              <p className="text-green-300 text-sm font-medium">
                ✓ {excelData.length} productos cargados
              </p>
            </motion.div>
          )}
        </div>
      </Card>
    </motion.div>
  );
};

export default FileUploadPanel;
import React from 'react';
import { motion } from 'framer-motion';
import { FileText, FileSpreadsheet, Download } from 'lucide-react';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';

const GeneratePanel = ({ onGeneratePDF, onGenerateExcel, isProcessing, excelData, companyInfo, images }) => {
  const isDataReady = excelData.length > 0;

  const countLoadedImages = (keys) => {
    if (!images || !keys) return 0;
    return keys.filter(k => images[k] !== null).length;
  };

  const uniqueCategories = isDataReady ? [...new Set(excelData.map(item => item.categoria).filter(Boolean))] : [];
  const uniqueSubcategories = isDataReady ? [...new Set(excelData.map(item => item.subcategoria).filter(Boolean))] : [];

  const requiredImagesLoaded = isDataReady && images?.logo && images?.mainCover;
  const allCategoryImagesLoaded = requiredImagesLoaded && countLoadedImages(uniqueCategories) === uniqueCategories.length;

  const canGeneratePdf = requiredImagesLoaded && allCategoryImagesLoaded;

  return (
    <motion.div
      initial={{ opacity: 0, x: -20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ delay: 0.3 }}
    >
      <Card className="p-6 bg-white/5 backdrop-blur-lg border-white/10 h-full flex flex-col">
        <div className="flex items-center gap-3 mb-4">
          <Download className="w-5 h-5 text-[#F0B000]" />
          <h2 className="text-xl font-semibold text-white">3. Generar Archivos</h2>
        </div>

        <div className="space-y-4 flex-grow flex flex-col justify-between">
          {/* Price selection section removed */}

          <div className="bg-gradient-to-r from-[#F0B000]/10 to-orange-500/10 border border-[#F0B000]/20 rounded-lg p-4">
            <h3 className="text-[#F0B000] font-medium mb-2">Resumen</h3>
            <div className="text-sm text-gray-300 space-y-1">
              <p>• Empresa: {companyInfo?.name || 'N/A'}</p>
              <p>• Productos: {excelData.length}</p>
              <p>• Logo: {images?.logo ? 'Cargado' : 'Pendiente'}</p>
              <p>• Portada Principal: {images?.mainCover ? 'Cargada' : 'Pendiente'}</p>
              <p>• Portadas Categoría: {countLoadedImages(uniqueCategories)} de {uniqueCategories.length} cargadas</p>
              <p>• Portadas Subcategoría: {countLoadedImages(uniqueSubcategories)} de {uniqueSubcategories.length} cargadas (Opcional)</p>
            </div>
          </div>

          <div className="space-y-3">
            <Button
              key="generate-pdf-btn"
              onClick={onGeneratePDF}
              disabled={!canGeneratePdf || isProcessing}
              className="w-full bg-gradient-to-r from-[#F0B000] to-orange-500 hover:from-[#F0B000]/90 hover:to-orange-600 text-black font-bold py-3 rounded-lg transition-all duration-200 transform hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <div className="flex items-center justify-center gap-2">
                {isProcessing ? (
                  <div key="spinner" className="w-4 h-4 border-2 border-black/30 border-t-black rounded-full animate-spin"></div>
                ) : (
                  <FileText key="icon" className="w-5 h-5" />
                )}
                <span>{isProcessing ? "Generando PDF..." : "Generar Catálogo PDF"}</span>
              </div>
            </Button>

            <Button
              onClick={onGenerateExcel}
              disabled={!isDataReady || isProcessing}
              variant="outline"
              className="w-full text-white border-white/30 hover:bg-white/10 hover:text-white font-bold py-3 rounded-lg transition-all duration-200"
            >
              {isProcessing ? "Procesando..." : (
                <div className="flex items-center justify-center gap-2">
                  <FileSpreadsheet className="w-5 h-5" />
                  Generar Lista Excel
                </div>
              )}
            </Button>

            {isDataReady && !canGeneratePdf && (
              <p className="text-yellow-400 text-xs text-center pt-2">
                Sube el logo, la portada principal y todas las portadas de categoría para generar el PDF.
              </p>
            )}
            {!isDataReady && (
              <p className="text-gray-400 text-sm text-center">
                Carga un archivo Excel para empezar.
              </p>
            )}
          </div>
        </div>
      </Card>
    </motion.div>
  );
};

export default GeneratePanel;
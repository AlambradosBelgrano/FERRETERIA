import React from 'react';
import { motion } from 'framer-motion';
import { FileSpreadsheet } from 'lucide-react';

const AppHeader = () => (
  <motion.div
    initial={{ opacity: 0, y: -20 }}
    animate={{ opacity: 1, y: 0 }}
    className="text-center mb-8"
  >
    <div className="flex items-center justify-center gap-3 mb-4">
      <div className="p-3 bg-gradient-to-r from-[#F0B000] to-orange-500 rounded-xl">
        <FileSpreadsheet className="w-8 h-8 text-white" />
      </div>
      <h1 className="text-4xl font-bold bg-gradient-to-r from-[#F0B000] to-orange-400 bg-clip-text text-transparent">
        Generador de Catálogo PDF
      </h1>
    </div>
    <p className="text-xl text-gray-300 max-w-2xl mx-auto">
      Convierte tu Excel en un catálogo de precios profesional con portadas por categoría.
    </p>
  </motion.div>
);

export default AppHeader;
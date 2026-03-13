import React from 'react';
import { motion } from 'framer-motion';
import { Card } from '@/components/ui/card';
import { Image as ImageIcon, XCircle } from 'lucide-react';

const DataPreview = ({ excelData, images }) => {
  const currencyFormatter = new Intl.NumberFormat('es-AR', { style: 'currency', currency: 'ARS' });

  const uniqueCategories = [...new Set(excelData.map(item => item.categoria).filter(Boolean))];
  const uniqueSubcategories = [...new Set(excelData.map(item => item.subcategoria).filter(Boolean))];

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.4 }}
      className="mt-8"
    >
      <Card className="p-6 bg-white/5 backdrop-blur-lg border-white/10">
        <h3 className="text-xl font-semibold text-white mb-4">Vista Previa de Datos</h3>
        <div className="grid md:grid-cols-2 gap-8">
          <div>
            <h4 className="text-lg font-semibold text-primary-brand mb-3">Primeros 5 Productos</h4>
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-white/20">
                    <th className="text-left text-gray-300 p-2">Producto</th>
                    <th className="text-left text-gray-300 p-2">Categoría</th>
                    <th className="text-left text-gray-300 p-2">Subcategoría</th>
                    <th className="text-right text-gray-300 p-2">Precio</th>
                  </tr>
                </thead>
                <tbody>
                  {excelData.slice(0, 5).map((item, index) => {
                    const productName = item.producto || `Producto ${index + 1}`;
                    const category = item.categoria || 'General';
                    const subcategory = item.subcategoria || '-';
                    const price = item.precio || 0;

                    return (
                      <tr key={index} className="border-b border-white/10">
                        <td className="text-white p-2">{productName}</td>
                        <td className="text-primary-brand p-2">{category}</td>
                        <td className="text-cyan-300 p-2">{subcategory}</td>
                        <td className="text-green-400 p-2 text-right font-medium">{currencyFormatter.format(price)}</td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
              {excelData.length > 5 && (
                <p className="text-gray-400 text-center mt-3 text-xs">
                  ... y {excelData.length - 5} productos más
                </p>
              )}
            </div>
          </div>
          <div>
            <h4 className="text-lg font-semibold text-primary-brand mb-3">Imágenes de Portada Cargadas</h4>
            <div className="space-y-2 max-h-48 overflow-y-auto pr-2">
              <div className="flex items-center justify-between text-sm">
                <span className="text-gray-300 truncate">Logo de la Empresa</span>
                {images.logo ? (
                  <div className="flex items-center gap-2 text-green-400">
                    <ImageIcon className="w-4 h-4" />
                    <span>Cargada</span>
                  </div>
                ) : (
                  <div className="flex items-center gap-2 text-yellow-400">
                    <XCircle className="w-4 h-4" />
                    <span>Pendiente</span>
                  </div>
                )}
              </div>
              {uniqueCategories.map(category => (
                <div key={category} className="flex items-center justify-between text-sm">
                  <span className="text-gray-300 truncate">{`Cat: ${category}`}</span>
                  {images[category] ? (
                    <div className="flex items-center gap-2 text-green-400">
                      <ImageIcon className="w-4 h-4" />
                      <span>Cargada</span>
                    </div>
                  ) : (
                    <div className="flex items-center gap-2 text-yellow-400">
                      <XCircle className="w-4 h-4" />
                      <span>Pendiente</span>
                    </div>
                  )}
                </div>
              ))}
              {uniqueSubcategories.map(subcategory => (
                <div key={subcategory} className="flex items-center justify-between text-sm">
                  <span className="text-gray-300 truncate">{`Sub: ${subcategory}`}</span>
                  {images[subcategory] ? (
                    <div className="flex items-center gap-2 text-green-400">
                      <ImageIcon className="w-4 h-4" />
                      <span>Cargada</span>
                    </div>
                  ) : (
                    <div className="flex items-center gap-2 text-yellow-400">
                      <XCircle className="w-4 h-4" />
                      <span>Pendiente</span>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      </Card>
    </motion.div>
  );
};

export default DataPreview;
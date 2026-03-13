import React, { useState, useEffect } from 'react';
import { Helmet } from 'react-helmet';
import { Toaster } from '@/components/ui/toaster';
import { useToast } from '@/components/ui/use-toast';
import * as XLSX from 'xlsx';
import { generatePdfWithCovers } from '@/lib/pdfGenerator';
import { generateExcelFile } from '@/lib/excelGenerator';

import AppHeader from '@/components/app/AppHeader';
import FileUploadPanel from '@/components/app/FileUploadPanel';
import ImageUploadPanel from '@/components/app/ImageUploadPanel';
import GeneratePanel from '@/components/app/GeneratePanel';
import DataPreview from '@/components/app/DataPreview';

function App() {
  const [excelData, setExcelData] = useState([]);
  const [uniqueCategories, setUniqueCategories] = useState([]);
  const [uniqueSubcategories, setUniqueSubcategories] = useState([]);
  const [images, setImages] = useState({ logo: null, mainCover: null });
  const [companyInfo] = useState({
    name: 'Alambrados Belgrano S.R.L',
    address: 'Camino General Belgrano N° 2820 - Gonnet',
    phone: '2215414455 - 4714455',
    email: 'ventas@alambradosbelgrano.com.ar',
  });
  const [isProcessing, setIsProcessing] = useState(false);
  const { toast } = useToast();

  useEffect(() => {
    if (excelData.length > 0) {
      const categories = [...new Set(excelData.map(item => item.categoria).filter(Boolean))];
      const subcategories = [...new Set(excelData.map(item => item.subcategoria).filter(Boolean))];
      setUniqueCategories(categories);
      setUniqueSubcategories(subcategories);
    }
  }, [excelData]);

  const handleFileUpload = (event) => {
    const file = event.target.files[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = async (e) => {
      try {
        const data = new Uint8Array(e.target.result);
        const workbook = XLSX.read(data, { type: 'array' });

        const sheetName = workbook.SheetNames.find(name => name.toUpperCase() === 'FERRETERIA') || workbook.SheetNames[0];
        const worksheet = workbook.Sheets[sheetName];
        const jsonData = XLSX.utils.sheet_to_json(worksheet, { header: 1, defval: "" });

        if (jsonData.length < 2) throw new Error("Archivo vacío");

        const COLUMN_MAP = {
          codigo: 0, producto: 1, precio: 4, activo: 11, categoria: 13, subcategoria: 14
        };

        const processedData = jsonData.slice(1)
          .filter(row => String(row[COLUMN_MAP.activo]).toUpperCase() === 'S')
          .map(row => ({
            codigo: String(row[COLUMN_MAP.codigo] || '').trim(),
            producto: String(row[COLUMN_MAP.producto] || '').trim(),
            categoria: String(row[COLUMN_MAP.categoria] || 'GENERAL').trim(),
            subcategoria: String(row[COLUMN_MAP.subcategoria] || '').trim(),
            precio: parseFloat(row[COLUMN_MAP.precio]) || 0
          }))
          .filter(item => item.producto);

        setExcelData(processedData);
        await autoLoadAssets(processedData);

        toast({ title: "Excel cargado", description: `${processedData.length} productos procesados.` });
      } catch (error) {
        toast({ title: "Error", description: "No se pudo procesar el Excel.", variant: "destructive" });
      }
    };
    reader.readAsArrayBuffer(file);
  };

  const autoLoadAssets = async (data) => {
    const categoriesInExcel = [...new Set(data.map(item => item.categoria).filter(Boolean))];
    const subcategoriesInExcel = [...new Set(data.map(item => item.subcategoria).filter(Boolean))];

    const toBase64 = async (url) => {
      try {
        const response = await fetch(url);
        if (!response.ok) return null;
        const blob = await response.blob();
        return new Promise((r) => { const rd = new FileReader(); rd.onloadend = () => r(rd.result); rd.readAsDataURL(blob); });
      } catch (e) { return null; }
    };

    const newImages = {};
    if (!images.logo) { const d = await toBase64('/images/logo.png'); if (d) newImages.logo = d; }
    if (!images.mainCover) { const d = await toBase64('/images/portadas/PORTADA.png'); if (d) newImages.mainCover = d; }

    const availableCats = [
      { name: '9.POSTES DE HORMIGON', file: '9.Postes de Hormigon.png' },
      { name: 'POSTES DE HORMIGON', file: 'Postes de Hormigon.png' },
      { name: 'ACCESORIOS', file: 'ACCESORIOS.png' },
      { name: 'ALAMBRES', file: 'ALAMBRES.png' },
      { name: 'CLAVOS', file: 'CLAVOS.png' },
      { name: 'MALLAS ELECTROSOLDADAS Y MAS', file: 'MALLAS ELECTROSOLDADAS Y MAS.png' },
      { name: 'PUERTAS Y PORTONES', file: 'PUERTAS Y PORTONES.png' },
      { name: 'SEGURIDAD', file: 'SEGURIDAD.png' },
      { name: 'TEJIDO ROMBOIDAL', file: 'TEJIDO ROMBOIDAL.png' },
      { name: 'ABERTURAS', file: 'Aberturas.png' },
      { name: 'ALAMBRES VARIOS', file: 'Alambres Varios.png' }
    ];
    for (const cat of categoriesInExcel) {
      if (images[cat]) continue;
      const match = availableCats.find(c => c.name === cat.toUpperCase().trim());
      if (match) {
        const d = await toBase64(`/images/portadas/${match.file}`);
        if (d) newImages[cat] = d;
      }
    }

    const availableSubs = [
      'Alambre Galvanizado.png',
      'Alambre Negro.png',
      'Alambres Acerados.png',
      'Concertina.png',
      'Ganchos.png',
      'Hexagonal y Mosquitero.png',
      'Mallas Electrosoldadas.png',
      'Mensulas.png',
      'Planchuelas.png',
      'Portones.png',
      'Pua.png',
      'Puertas.png',
      'Punta Paris.png',
      'Rollos por 10 mts.png',
      'Tensores.png'
    ];
    for (const sub of subcategoriesInExcel) {
      if (images[sub]) continue;
      const match = availableSubs.find(s => s.toLowerCase().replace(/\.(png|jpg|jpeg)$/, '') === sub.toLowerCase().trim());
      if (match) {
        const d = await toBase64(`/images/subcategorias/${match}`);
        if (d) newImages[sub] = d;
      }
    }

    setImages(prev => ({ ...prev, ...newImages }));
  };

  const handleMassImageUpload = (event) => {
    const files = Array.from(event.target.files);
    files.forEach(file => {
      const reader = new FileReader();
      reader.onloadend = () => {
        const name = file.name.toLowerCase().replace(/\.[^/.]+$/, "").trim();
        const id = uniqueCategories.find(c => c.toLowerCase().trim() === name) ||
          uniqueSubcategories.find(s => s.toLowerCase().trim() === name) ||
          (name === 'logo' ? 'logo' : name === 'portada' ? 'mainCover' : name);
        setImages(prev => ({ ...prev, [id]: reader.result }));
      };
      reader.readAsDataURL(file);
    });
    toast({ title: "Imágenes cargadas", description: "Se han procesado los archivos seleccionados." });
  };

  const onUpdateImage = (id, dataUrl) => setImages(prev => ({ ...prev, [id]: dataUrl }));
  const onDeleteImage = (id) => setImages(prev => ({ ...prev, [id]: null }));
  const onAddCustomImage = (id, dataUrl) => setImages(prev => ({ ...prev, [id]: dataUrl }));

  const generatePDF = async () => {
    if (!excelData.length) return toast({ title: "Falta Excel", variant: "destructive" });
    setIsProcessing(true);
    try {
      await generatePdfWithCovers({ excelData, companyInfo, images });
      toast({ title: "PDF Generado" });
    } catch (e) { toast({ title: "Error PDF", variant: "destructive" }); }
    finally { setIsProcessing(false); }
  };

  return (
    <div className="min-h-screen bg-gray-900 text-white font-sans p-4">
      <Helmet><title>Catalog Creator - Alambrados Belgrano</title></Helmet>
      <div className="max-w-7xl mx-auto space-y-8">
        <AppHeader />
        <div className="grid lg:grid-cols-12 gap-8">
          <div className="lg:col-span-4 space-y-8">
            <FileUploadPanel onFileUpload={handleFileUpload} excelData={excelData} />
            <GeneratePanel onGeneratePDF={generatePDF} isProcessing={isProcessing} excelData={excelData} images={images} />
          </div>
          <div className="lg:col-span-8">
            <ImageUploadPanel
              uniqueCategories={uniqueCategories}
              uniqueSubcategories={uniqueSubcategories}
              images={images}
              onMassImageUpload={handleMassImageUpload}
              onUpdateImage={onUpdateImage}
              onDeleteImage={onDeleteImage}
              onAddCustomImage={onAddCustomImage}
            />
          </div>
        </div>
        {excelData.length > 0 && <DataPreview excelData={excelData} images={images} />}
      </div>
      <Toaster />
    </div>
  );
}

export default App;
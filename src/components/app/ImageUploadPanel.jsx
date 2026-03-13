import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import {
  ImageDown as ImageUp,
  Trash2,
  RefreshCw,
  Building,
  BookImage,
  Image as ImageIcon,
  Layers,
  Plus,
  Search,
  CheckCircle2,
  XCircle,
  FileQuestion,
  Eye,
  X
} from 'lucide-react';

const ImageLightBox = ({ image, label, onClose }) => {
  if (!image) return null;
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/90 backdrop-blur-sm"
      onClick={onClose}
    >
      <motion.div
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        exit={{ scale: 0.9, opacity: 0 }}
        className="relative max-w-5xl w-full max-h-[90vh] flex flex-col items-center gap-4"
        onClick={e => e.stopPropagation()}
      >
        <div className="absolute top-2 right-2 z-10">
          <Button size="icon" variant="ghost" className="text-white hover:bg-white/20 rounded-full" onClick={onClose}>
            <X className="w-6 h-6" />
          </Button>
        </div>
        <div className="w-full h-full rounded-2xl overflow-hidden shadow-2xl border border-white/10 bg-black">
          <img src={image} alt={label} className="w-full h-full object-contain" />
        </div>
        <div className="bg-white/10 backdrop-blur-md px-6 py-2 rounded-full border border-white/20">
          <span className="text-white font-bold tracking-tight">{label}</span>
        </div>
      </motion.div>
    </motion.div>
  );
};

const ImageStatusItem = ({ id, label, image, icon: Icon, type, onUpdate, onDelete, onPreview }) => {
  const handleReplace = (e) => {
    const file = e.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onloadend = () => onUpdate(id, reader.result);
    reader.readAsDataURL(file);
  };

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      className="group relative flex items-center justify-between p-3 bg-white/5 hover:bg-white/10 rounded-xl transition-all border border-white/5 hover:border-white/20"
    >
      <div className="flex items-center gap-4 flex-1 min-w-0">
        <div className="relative w-14 h-14 bg-black/40 rounded-lg border border-white/10 overflow-hidden flex items-center justify-center shrink-0 shadow-inner group-hover:border-primary-brand/30 transition-colors">
          {image ? (
            <>
              <img src={image} alt={label} className="w-full h-full object-cover transition-transform group-hover:scale-110" />
              <button
                onClick={() => onPreview(image, label)}
                className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 flex items-center justify-center transition-opacity"
              >
                <Eye className="w-5 h-5 text-white" />
              </button>
            </>
          ) : (
            <Icon className={`w-6 h-6 ${type === 'cat' ? 'text-primary-brand/40' : 'text-cyan-400/40'}`} />
          )}
        </div>
        <div className="flex flex-col min-w-0">
          <span className="text-white font-semibold text-sm truncate leading-tight mb-1">{label}</span>
          <div className="flex items-center gap-1.5">
            <span className={`text-[10px] px-1.5 py-0.5 rounded-sm font-bold uppercase tracking-wider ${type === 'cat' ? 'bg-primary-brand/20 text-primary-brand' : 'bg-cyan-500/20 text-cyan-400'}`}>
              {type === 'cat' ? 'Categoría' : 'Subcategoría'}
            </span>
            {image && <span className="text-[10px] text-green-500 flex items-center gap-1"><CheckCircle2 className="w-2.5 h-2.5" /> Vinculada</span>}
          </div>
        </div>
      </div>

      <div className="flex items-center gap-2">
        <input type="file" id={`replace-${id}`} accept="image/*" className="hidden" onChange={handleReplace} />
        <label htmlFor={`replace-${id}`}>
          <Button size="icon" variant="ghost" className="h-9 w-9 text-blue-400 hover:text-white hover:bg-blue-600/20" title="Reemplazar">
            <RefreshCw className="h-4 w-4" />
          </Button>
        </label>
        {image && (
          <Button size="icon" variant="ghost" className="h-9 w-9 text-red-400 hover:text-white hover:bg-red-600/20" onClick={() => onDelete(id)} title="Eliminar">
            <Trash2 className="h-4 w-4" />
          </Button>
        )}
      </div>
    </motion.div>
  );
};

const NewImageDialog = ({ onAdd }) => {
  const [name, setName] = useState('');
  const [file, setFile] = useState(null);
  const [preview, setPreview] = useState(null);

  const handleFile = (e) => {
    const f = e.target.files[0];
    if (!f) return;
    setFile(f);
    const r = new FileReader();
    r.onloadend = () => setPreview(r.result);
    r.readAsDataURL(f);
  };

  const handleAdd = () => {
    if (!name || !preview) return;
    onAdd(name, preview);
    setName(''); setFile(null); setPreview(null);
  };

  return (
    <div className="p-4 bg-white/5 rounded-2xl border border-white/10 space-y-4">
      <h3 className="text-sm font-bold text-white flex items-center gap-2">
        <Plus className="w-4 h-4 text-primary-brand" /> Agregar Nueva Imagen Personalizada
      </h3>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div className="space-y-3">
          <Input
            placeholder="Nombre (ej: Postes, Malla...)"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="bg-black/20 border-white/10 text-white"
          />
          <input type="file" id="custom-img" accept="image/*" onChange={handleFile} className="hidden" />
          <Button asChild variant="outline" className="w-full border-dashed border-white/20 hover:border-primary-brand/50 text-gray-400 hover:text-white">
            <label htmlFor="custom-img" className="cursor-pointer">
              {file ? file.name : 'Seleccionar Archivo'}
            </label>
          </Button>
        </div>
        <div className="h-full min-h-[80px] bg-black/40 rounded-xl border border-white/10 flex items-center justify-center overflow-hidden">
          {preview ? <img src={preview} className="w-full h-full object-cover" /> : <ImageIcon className="text-white/10 w-8 h-8" />}
        </div>
      </div>
      <Button
        onClick={handleAdd}
        disabled={!name || !preview}
        className="w-full bg-primary-brand hover:bg-primary-brand/90 text-white font-bold"
      >
        Vincular a la Galería
      </Button>
    </div>
  );
};

const ImageUploadPanel = ({ uniqueCategories, uniqueSubcategories, images, onMassImageUpload, onUpdateImage, onDeleteImage, onAddCustomImage }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [previewData, setPreviewData] = useState(null);

  const allImagesKeys = Object.keys(images).filter(k => images[k] && k !== 'logo' && k !== 'mainCover' && !uniqueCategories.includes(k) && !uniqueSubcategories.includes(k));

  const handlePreview = (image, label) => {
    setPreviewData({ image, label });
  };

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="h-full space-y-6">
      <AnimatePresence>
        {previewData && (
          <ImageLightBox
            image={previewData.image}
            label={previewData.label}
            onClose={() => setPreviewData(null)}
          />
        )}
      </AnimatePresence>

      <Card className="p-6 bg-white/5 backdrop-blur-3xl border-white/10 shadow-2xl flex flex-col h-[calc(100vh-180px)] min-h-[600px] rounded-3xl overflow-hidden">
        {/* Header Section */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-8">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 bg-primary-brand/10 rounded-2xl flex items-center justify-center border border-primary-brand/20">
              <ImageIcon className="w-6 h-6 text-primary-brand" />
            </div>
            <div>
              <h2 className="text-2xl font-black text-white tracking-tight">Galería de Catálogo</h2>
              <p className="text-xs text-gray-400 font-medium">Gestiona y vincula activos visuales</p>
            </div>
          </div>

          <div className="flex items-center gap-2 w-full sm:w-auto">
            <div className="relative flex-1 sm:w-64">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500" />
              <Input
                placeholder="Buscar imagen..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-9 bg-white/5 border-white/10 h-10 rounded-xl text-white placeholder:text-gray-500"
              />
            </div>
            <input type="file" id="mass-up" multiple accept="image/*" className="hidden" onChange={onMassImageUpload} />
            <label htmlFor="mass-up">
              <Button asChild size="icon" className="h-10 w-10 bg-primary-brand hover:bg-primary-brand/80 text-white rounded-xl shadow-lg ring-offset-gray-900 focus:ring-2 ring-primary-brand">
                <span className="cursor-pointer"><ImageUp className="w-5 h-5" /></span>
              </Button>
            </label>
          </div>
        </div>

        <div className="flex-1 overflow-y-auto pr-2 custom-scrollbar space-y-8 pb-4">
          <NewImageDialog onAdd={onAddCustomImage} />

          {/* General Section */}
          <div className="space-y-4">
            <h3 className="text-xs font-black text-white/40 uppercase tracking-[0.2em] flex items-center gap-2 px-1">
              <ImageIcon className="w-3 h-3" /> Identidad Visual
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <ImageStatusItem id="logo" label="Logo Coporal" image={images.logo} icon={Building} type="cat" onUpdate={onUpdateImage} onDelete={onDeleteImage} onPreview={handlePreview} />
              <ImageStatusItem id="mainCover" label="Portada Catálogo" image={images.mainCover} icon={BookImage} type="cat" onUpdate={onUpdateImage} onDelete={onDeleteImage} onPreview={handlePreview} />
            </div>
          </div>

          {/* Logic Sections */}
          {(uniqueCategories.length > 0 || uniqueSubcategories.length > 0) ? (
            <div className="space-y-8">
              <div className="space-y-4">
                <h3 className="text-xs font-black text-white/40 uppercase tracking-[0.2em] flex items-center gap-2 px-1">
                  <BookImage className="w-3 h-3" /> Portadas de Categoría
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {uniqueCategories.filter(c => c.toLowerCase().includes(searchTerm.toLowerCase())).map(cat => (
                    <ImageStatusItem key={cat} id={cat} label={cat} image={images[cat]} icon={ImageIcon} type="cat" onUpdate={onUpdateImage} onDelete={onDeleteImage} onPreview={handlePreview} />
                  ))}
                </div>
              </div>

              <div className="space-y-4">
                <h3 className="text-xs font-black text-white/40 uppercase tracking-[0.2em] flex items-center gap-2 px-1">
                  <Layers className="w-3 h-3" /> Imágenes de Subcategoría
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {uniqueSubcategories.filter(s => s.toLowerCase().includes(searchTerm.toLowerCase())).map(sub => (
                    <ImageStatusItem key={sub} id={sub} label={sub} image={images[sub]} icon={Layers} type="sub" onUpdate={onUpdateImage} onDelete={onDeleteImage} onPreview={handlePreview} />
                  ))}
                </div>
              </div>
            </div>
          ) : (
            <div className="p-12 text-center bg-white/5 rounded-3xl border border-white/5 border-dashed">
              <FileQuestion className="w-12 h-12 text-white/10 mx-auto mb-4" />
              <h4 className="text-lg font-bold text-white/60">Esperando Datos de Excel</h4>
              <p className="text-sm text-gray-500 max-w-xs mx-auto mt-2">
                Subí tu lista de precios para que el sistema identifique automáticamente las categorías y subcategorías.
              </p>
            </div>
          )}

          {/* Extra Custom Images */}
          {allImagesKeys.length > 0 && (
            <div className="space-y-4 pt-4 border-t border-white/5">
              <h3 className="text-xs font-black text-white/40 uppercase tracking-[0.2em] flex items-center gap-2 px-1">
                <Plus className="w-3 h-3" /> Galería Libre
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-white/60">
                {allImagesKeys.map(k => (
                  <ImageStatusItem key={k} id={k} label={k} image={images[k]} icon={ImageIcon} type="sub" onUpdate={onUpdateImage} onDelete={onDeleteImage} onPreview={handlePreview} />
                ))}
              </div>
            </div>
          )}
        </div>
      </Card>
    </motion.div>
  );
};

export default ImageUploadPanel;
import React from 'react';
import { motion } from 'framer-motion';
import { Settings, Image as ImageIcon } from 'lucide-react';
import { Card } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Button } from '@/components/ui/button';

const ConfigPanel = ({ companyInfo, setCompanyInfo, onLogoUpload }) => (
  <motion.div
    initial={{ opacity: 0, y: 20 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ delay: 0.2 }}
  >
    <Card className="p-6 bg-white/10 backdrop-blur-lg border-white/20 h-full">
      <div className="flex items-center gap-3 mb-4">
        <Settings className="w-5 h-5 text-blue-400" />
        <h2 className="text-xl font-semibold text-white">2. Configuración</h2>
      </div>
      
      <div className="space-y-4">
        <div>
          <Label className="text-white mb-2 block">Logo de la Empresa</Label>
          <Input
            type="file"
            accept="image/*"
            onChange={onLogoUpload}
            className="hidden"
            id="logo-upload"
          />
          <label htmlFor="logo-upload" className="w-full">
            <Button asChild variant="outline" className="w-full bg-white/10 border-white/20 text-white hover:bg-white/20 cursor-pointer">
              <div className="flex items-center gap-2">
                <ImageIcon className="w-4 h-4" />
                {companyInfo.logo ? 'Cambiar logo' : 'Subir logo'}
              </div>
            </Button>
          </label>
          {companyInfo.logo && (
            <div className="mt-2 bg-green-500/20 border border-green-500/30 rounded-lg p-2 text-center">
                <p className="text-green-300 text-xs font-medium">✓ Logo cargado</p>
            </div>
          )}
        </div>
        <div>
          <Label className="text-white mb-2 block">Nombre de la Empresa</Label>
          <Input
            value={companyInfo.name}
            onChange={(e) => setCompanyInfo(prev => ({...prev, name: e.target.value}))}
            className="bg-white/10 border-white/20 text-white placeholder-gray-400"
          />
        </div>
        
        <div>
          <Label className="text-white mb-2 block">Dirección</Label>
          <Input
            value={companyInfo.address}
            onChange={(e) => setCompanyInfo(prev => ({...prev, address: e.target.value}))}
            className="bg-white/10 border-white/20 text-white placeholder-gray-400"
          />
        </div>
        
        <div>
          <Label className="text-white mb-2 block">Teléfono</Label>
          <Input
            value={companyInfo.phone}
            onChange={(e) => setCompanyInfo(prev => ({...prev, phone: e.target.value}))}
            className="bg-white/10 border-white/20 text-white placeholder-gray-400"
          />
        </div>
        
        <div>
          <Label className="text-white mb-2 block">Email</Label>
          <Input
            value={companyInfo.email}
            onChange={(e) => setCompanyInfo(prev => ({...prev, email: e.target.value}))}
            className="bg-white/10 border-white/20 text-white placeholder-gray-400"
          />
        </div>
      </div>
    </Card>
  </motion.div>
);

export default ConfigPanel;
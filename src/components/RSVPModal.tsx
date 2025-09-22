import { useState } from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { PartyPopper, ExternalLink, Sparkles } from 'lucide-react';

interface RSVPModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export const RSVPModal = ({ open, onOpenChange }: RSVPModalProps) => {
  const handleConfirm = () => {
    // Redirect to Google Form
    window.open('https://docs.google.com/forms/d/e/1FAIpQLSd0S3cv_tvFkQ1FLrHxoYZhCJHcRQ-o5U4U7eljZOgMHPihIQ/viewform?usp=header', '_blank');
    onOpenChange(false);
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="card-glass max-w-md mx-auto border-white/30 backdrop-blur-xl">
        <DialogHeader className="text-center">
          <div className="w-16 h-16 bg-gradient-to-r from-purple-500 to-pink-500 rounded-2xl mx-auto mb-4 flex items-center justify-center animate-bounce-subtle">
            <PartyPopper className="w-8 h-8 text-white" />
          </div>
          <DialogTitle className="font-display text-3xl font-bold text-gradient">
            Confirmar Presença
          </DialogTitle>
        </DialogHeader>
        
        <div className="text-center space-y-6 mt-6">
          <p className="font-body text-lg text-gray-600 leading-relaxed">
            Você será redirecionado para um formulário simples onde poderá confirmar sua presença! 
            <span className="text-2xl ml-2">🎊</span>
          </p>

          <div className="bg-gradient-to-r from-purple-50 to-pink-50 rounded-2xl p-4 border border-purple-100">
            <Sparkles className="w-6 h-6 text-purple-600 mx-auto mb-2" />
            <p className="font-body text-sm text-purple-700 font-medium">
              Rápido e fácil de preencher!
            </p>
          </div>
          
          <div className="flex gap-4 pt-4">
            <Button
              type="button"
              variant="outline"
              onClick={() => onOpenChange(false)}
              className="flex-1 font-body rounded-xl border-gray-200 hover:bg-gray-50"
            >
              Cancelar
            </Button>
            <Button
              onClick={handleConfirm}
              className="flex-1 btn-modern-primary font-body"
            >
              <ExternalLink className="w-4 h-4 mr-2" />
              Confirmar
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
};
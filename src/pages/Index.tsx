import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Heart, MapPin, Clock, Calendar, Sparkles, Gift, MessageCircle, PartyPopper } from 'lucide-react';
import { RSVPModal } from '@/components/RSVPModal';

const Index = () => {
  const [isRSVPModalOpen, setIsRSVPModalOpen] = useState(false);

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-pink-50 to-cyan-50 relative overflow-hidden bg-mesh">
      {/* Modern Floating Elements */}
      <div className="absolute top-20 left-10 w-32 h-32 bg-gradient-to-r from-purple-400 to-pink-400 rounded-full blur-3xl opacity-30 animate-float" />
      <div className="absolute top-40 right-20 w-24 h-24 bg-gradient-to-r from-cyan-400 to-blue-400 rounded-full blur-2xl opacity-25 animate-bounce-subtle" style={{ animationDelay: '1s' }} />
      <div className="absolute bottom-32 left-1/4 w-40 h-40 bg-gradient-to-r from-pink-300 to-orange-300 rounded-full blur-3xl opacity-20 animate-float" style={{ animationDelay: '2s' }} />
      <div className="absolute bottom-20 right-1/3 w-28 h-28 bg-gradient-to-r from-purple-300 to-cyan-300 rounded-full blur-2xl opacity-30 animate-bounce-subtle" style={{ animationDelay: '0.5s' }} />
      
      <main className="relative z-10 container mx-auto px-6 py-12">
        {/* Hero Header - Modern Design */}
        <header className="text-center mb-16 animate-fade-in-up">
          <div className="mb-8">
            <div className="inline-flex items-center justify-center w-20 h-20 bg-gradient-to-r from-purple-500 to-pink-500 rounded-3xl mb-6 shadow-large animate-bounce-subtle">
              <PartyPopper className="w-10 h-10 text-white" />
            </div>
          </div>
          
          <h1 className="font-display text-6xl md:text-8xl lg:text-9xl font-bold text-gradient mb-6 leading-tight tracking-tight">
            NIVER DA LULU
          </h1>
          
          <div className="flex items-center justify-center gap-4 mb-6">
            <div className="flex items-center gap-2">
              <Heart className="w-8 h-8 text-pink-500 animate-bounce-subtle" />
              <span className="font-display text-4xl text-gradient-accent">28</span>
              <Heart className="w-8 h-8 text-purple-500 animate-bounce-subtle" style={{ animationDelay: '0.5s' }} />
            </div>
          </div>
          
          <p className="font-body text-xl text-gray-600 max-w-2xl mx-auto leading-relaxed">
            Uma celebração única e especial que promete ser inesquecível! ✨
          </p>
        </header>

        {/* Event Details - Modern Grid */}
        <section className="mb-20 animate-fade-in-up" style={{ animationDelay: '0.4s' }}>
          <div className="max-w-4xl mx-auto">
            <h3 className="font-display text-4xl font-bold text-center text-gradient mb-16">
              Detalhes da Festa
            </h3>
            
            <div className="grid md:grid-cols-3 gap-8 mb-8">
              {/* Date Card */}
              <div className="card-glass p-8 text-center group hover:scale-105 transition-all duration-300">
                <div className="w-16 h-16 bg-gradient-to-r from-purple-500 to-pink-500 rounded-2xl mx-auto mb-6 flex items-center justify-center group-hover:rotate-12 transition-transform duration-300">
                  <Calendar className="w-8 h-8 text-white" />
                </div>
                <div className="font-body text-sm text-gray-500 mb-2 uppercase tracking-wide">Data</div>
                <div className="font-display text-2xl font-bold text-gray-800 mb-1">27 de Setembro</div>
                <div className="font-display text-xl text-purple-600 font-semibold">2025</div>
              </div>

              {/* Time Card */}
              <div className="card-glass p-8 text-center group hover:scale-105 transition-all duration-300">
                <div className="w-16 h-16 bg-gradient-to-r from-cyan-500 to-blue-500 rounded-2xl mx-auto mb-6 flex items-center justify-center group-hover:rotate-12 transition-transform duration-300">
                  <Clock className="w-8 h-8 text-white" />
                </div>
                <div className="font-body text-sm text-gray-500 mb-2 uppercase tracking-wide">Horário</div>
                <div className="font-display text-2xl font-bold text-gray-800">12h da Manhã</div>
                <div className="font-body text-sm text-gray-600">Almoço + Bebidas</div>
              </div>

              {/* MessageCircle Card */}
              <div className="card-glass p-8 text-center group hover:scale-105 transition-all duration-300">
                <div className="w-16 h-16 bg-gradient-to-r from-pink-500 to-orange-500 rounded-2xl mx-auto mb-6 flex items-center justify-center group-hover:rotate-12 transition-transform duration-300">
                  <MessageCircle className="w-8 h-8 text-white" />
                </div>
                <div className="font-body text-sm text-gray-500 mb-2 uppercase tracking-wide">Diversão</div>
                <div className="font-display text-2xl font-bold text-gray-800">Muitas fofocas</div>
                <div className="font-body text-sm text-gray-600">Ouvidos vão esquentar</div>
              </div>
            </div>

            {/* Location Card - Full Width */}
            <div className="card-bento p-10 text-center">
              <div className="w-20 h-20 bg-gradient-to-r from-purple-600 to-pink-600 rounded-3xl mx-auto mb-8 flex items-center justify-center shadow-glow">
                <MapPin className="w-10 h-10 text-white" />
              </div>
              
              <div className="font-body text-sm text-gray-500 mb-4 uppercase tracking-wide">Local da Festa</div>
              <div className="font-display text-3xl md:text-4xl font-bold text-gradient mb-4">
                ROOFTOP GRAN MARQUISE
              </div>
              <div className="font-body text-xl text-gray-700 mb-2">
                Av Beira Mar, 3980 - Mucuripe
              </div>
              <div className="inline-flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-purple-100 to-pink-100 rounded-full">
                <Sparkles className="w-4 h-4 text-purple-600" />
                <span className="font-body text-sm font-medium text-purple-800">Vista incrível do mar</span>
              </div>
            </div>
          </div>
        </section>

        {/* CTA Section - Ultra Modern */}
        <section className="text-center mb-16 animate-scale-in" style={{ animationDelay: '0.6s' }}>
          <div className="max-w-2xl mx-auto card-bento p-12">
            <div className="w-24 h-24 bg-gradient-to-r from-purple-500 via-pink-500 to-orange-500 rounded-full mx-auto mb-8 flex items-center justify-center animate-pulse shadow-glow">
              <Heart className="w-12 h-12 text-white" />
            </div>
            
            <h4 className="font-display text-4xl font-bold text-gradient mb-6">
              Você vai comparecer?
            </h4>
            
            <p className="font-body text-lg text-gray-600 mb-10 leading-relaxed max-w-md mx-auto">
              Sua presença é o melhor presente (Mas se quiser levar um kitkat, aceito)! Confirme para garantir seu lugar nessa festa incrível 🎊
            </p>
            
            <Button
              onClick={() => setIsRSVPModalOpen(true)}
              className="btn-modern-primary text-lg px-12 py-6 rounded-2xl font-bold shadow-glow hover:shadow-2xl transform hover:scale-110 active:scale-95 transition-all duration-300"
            >
              <Sparkles className="w-6 h-6 mr-3" />
              CONFIRMAR PRESENÇA
              <PartyPopper className="w-6 h-6 ml-3" />
            </Button>
          </div>
        </section>

        {/* Footer Message */}
        <section className="text-center animate-fade-in-up" style={{ animationDelay: '0.8s' }}>
          <div className="max-w-lg mx-auto">
            <p className="font-body text-lg text-gray-500 italic leading-relaxed">
              "Mal posso esperar para celebrar com você! Vai ser épico!" 
              <span className="text-2xl ml-2">🎉✨</span>
            </p>
          </div>
        </section>
      </main>

      {/* RSVP Modal */}
      <RSVPModal 
        open={isRSVPModalOpen} 
        onOpenChange={setIsRSVPModalOpen}
      />
    </div>
  );
};

export default Index;
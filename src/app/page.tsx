'use client';

import React, { Suspense, useCallback, useEffect, useState } from 'react';
import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import {
  ArrowRight,
  BarChart2,
  Barcode,
  Check,
  CheckCircle2,
  Cpu,
  CreditCard,
  Filter,
  Globe,
  Landmark,
  LifeBuoy,
  Loader2,
  Lock,
  PackageCheck,
  Search,
  Shield,
  ShieldCheck,
  ShoppingBag,
  Sparkles,
  Store,
  Truck,
  UploadCloud,
  Zap,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { LogoFooter } from '@/components/logo';
import { LaunchLegalModals } from '@/components/launch/LaunchLegalModals';
import { validateItalianVatChecksum } from '@/lib/italian-vat';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';

function AutoOpenApplyTrigger({ onOpen }: { onOpen: () => void }) {
  const searchParams = useSearchParams();

  useEffect(() => {
    const candidati = searchParams?.get('candidati');
    const apply = searchParams?.get('apply');
    if (
      candidati === 'true' ||
      candidati === '1' ||
      apply === 'true' ||
      apply === '1'
    ) {
      onOpen();
    }
  }, [searchParams, onOpen]);

  return null;
}

export default function LaunchPage() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [activeModal, setActiveModal] = useState<
    'terms' | 'privacy' | 'cookies' | 'legal' | 'wholesale' | 'returns' | null
  >(null);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [emailCopied, setEmailCopied] = useState(false);
  const [vatError, setVatError] = useState<string | null>(null);
  const [submitError, setSubmitError] = useState<string | null>(null);

  const openDialog = useCallback(() => setIsDialogOpen(true), []);

  const handleDialogOpenChange = (open: boolean) => {
    setIsDialogOpen(open);
    if (!open) {
      setTimeout(() => {
        setIsSubmitted(false);
        setVatError(null);
        setSubmitError(null);
      }, 300);
      if (typeof window !== 'undefined') {
        const url = new URL(window.location.href);
        if (url.searchParams.has('candidati') || url.searchParams.has('apply')) {
          url.searchParams.delete('candidati');
          url.searchParams.delete('apply');
          window.history.replaceState({}, '', url.pathname + url.search + url.hash);
        }
      }
    }
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setVatError(null);
    setSubmitError(null);

    const formData = new FormData(e.currentTarget);
    const vatRaw = String(formData.get('vatNumber') || '').trim();

    if (!validateItalianVatChecksum(vatRaw)) {
      setVatError('Inserisci una Partita IVA italiana valida (11 cifre, es. IT01234567890).');
      return;
    }

    setIsSubmitting(true);

    const data = {
      companyName: formData.get('companyName'),
      vatNumber: vatRaw,
      fullName: formData.get('fullName'),
      email: formData.get('email'),
      phone: formData.get('phone'),
      location: formData.get('location'),
      certifications: formData.get('certifications'),
      message: formData.get('message'),
    };

    try {
      const response = await fetch('/api/producer-apply', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      });

      if (response.ok) {
        setIsSubmitted(true);
      } else {
        const payload = await response.json().catch(() => null);
        const msg =
          payload?.error ||
          "Errore durante l'invio. Riprova più tardi o scrivici a info@evoomade.com.";
        if (msg.toLowerCase().includes('partita iva')) {
          setVatError(msg);
        } else {
          setSubmitError(msg);
        }
      }
    } catch {
      setSubmitError('Si è verificato un errore di connessione. Riprova più tardi.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#fcfaf7] selection:bg-[#28483B] selection:text-white font-sans text-[#131f16]">
      <Suspense fallback={null}>
        <AutoOpenApplyTrigger onOpen={openDialog} />
      </Suspense>

      {/* Standalone Navigation (Zero marketplace/login/signup links) */}
      <nav className="sticky top-0 z-40 w-full bg-[#ebdabc] border-b border-[#28483B]/10 px-5 sm:px-8 lg:px-10 h-20 flex items-center justify-between gap-4">
        <Link href="/" className="flex items-center space-x-2 shrink-0">
          <LogoFooter />
        </Link>

        <div className="hidden lg:flex items-center space-x-8 text-[#28483B] text-[11px] font-black uppercase tracking-[0.18em]">
          <a href="#come-funziona" className="hover:opacity-70 transition-opacity">
            Come Funziona
          </a>
          <a href="#piattaforma" className="hover:opacity-70 transition-opacity">
            La Piattaforma
          </a>
          <a href="#sponsorship" className="hover:opacity-70 transition-opacity">
            Visibilità
          </a>
          <a href="#vantaggi" className="hover:opacity-70 transition-opacity">
            Perché EvooMade
          </a>
        </div>

        <Button
          onClick={openDialog}
          className="h-9 sm:h-10 px-5 sm:px-6 bg-[#28483B] text-white hover:bg-black border-none rounded-full text-[10px] font-black uppercase tracking-widest shadow-md shadow-[#28483B]/20 transition-all hover:scale-105"
        >
          Candidati
        </Button>
      </nav>

      {/* Application Dialog Modal (Auto-opens with ?candidati=true or ?apply=true) */}
      <Dialog open={isDialogOpen} onOpenChange={handleDialogOpenChange}>
        <DialogContent className="max-w-4xl w-[95vw] p-0 overflow-hidden bg-white rounded-[24px] sm:rounded-[36px] border-none shadow-2xl max-h-[92vh]">
          <DialogHeader className="sr-only">
            <DialogTitle>Candidatura Produttore</DialogTitle>
            <DialogDescription>
              Modulo di iscrizione per i produttori di Olio Extra Vergine di Oliva su EvooMade.
            </DialogDescription>
          </DialogHeader>

          <div className="grid md:grid-cols-5 max-h-[92vh] overflow-y-auto md:overflow-hidden">
            {/* Sidebar */}
            <div className="md:col-span-2 bg-[#28483B] p-6 sm:p-8 lg:p-10 text-white flex flex-col justify-between relative overflow-hidden">
              <div className="absolute top-0 right-0 p-8 opacity-10 pointer-events-none">
                <Store className="h-44 w-44" />
              </div>
              <div className="relative z-10 space-y-4 sm:space-y-6">
                <Badge className="bg-[#ebdabc] text-[#28483B] border-none px-3.5 py-1 text-[9px] font-black uppercase tracking-widest">
                  Programma Produttori • Selezione Top 50
                </Badge>
                <h2 className="text-2xl sm:text-3xl font-black uppercase tracking-tight leading-tight">
                  Vendi il tuo Olio su EvooMade.
                </h2>
                <p className="text-xs sm:text-sm text-white/75 leading-relaxed font-medium">
                  Nessun costo fisso o abbonamento. Selezioniamo le prime 50 aziende
                  d&apos;eccellenza per storia, tradizione, innovazione e certificazioni. Il nostro
                  team ti contatterà entro 48 ore per valutare la candidatura e configurare la tua
                  vetrina gratuitamente.
                </p>
                <div className="hidden sm:block space-y-2.5 pt-1">
                  {[
                    'Selezione Chiusa: Primi 50 Frantoi',
                    'Setup & Caricamento Prodotti Gratis',
                    'Zero Costi Fissi o Abbonamenti',
                    'Accredito Diretto su Conto Bancario',
                    'Assistente IA SEO & Scanner Barcode',
                  ].map((item, i) => (
                    <div
                      key={i}
                      className="flex items-center gap-2.5 text-[10px] font-bold uppercase tracking-wider text-[#ebdabc]"
                    >
                      <Check className="h-3.5 w-3.5 shrink-0 text-[#ebdabc]" />
                      <span>{item}</span>
                    </div>
                  ))}
                </div>
              </div>
              <div className="relative z-10 pt-5">
                <p className="text-[10px] text-white/60 uppercase font-medium tracking-wider">
                  Richieste dirette a: info@evoomade.com
                </p>
              </div>
            </div>

            {/* Form Area */}
            <div className="md:col-span-3 p-6 sm:p-8 lg:p-10 md:overflow-y-auto">
              {isSubmitted ? (
                <div className="h-full flex flex-col items-center justify-center text-center space-y-5 py-8">
                  <div className="h-16 w-16 bg-green-100 rounded-full flex items-center justify-center mb-2">
                    <CheckCircle2 className="h-8 w-8 text-green-600" />
                  </div>
                  <h3 className="text-2xl font-black uppercase tracking-tight text-[#28483B]">
                    Candidatura Inviata!
                  </h3>
                  <p className="text-gray-600 text-sm max-w-sm mx-auto leading-relaxed">
                    Grazie per il tuo interesse. Abbiamo ricevuto la tua richiesta e il team di
                    EvooMade ti contatterà entro 48 ore.
                  </p>
                  <Button
                    onClick={() => handleDialogOpenChange(false)}
                    className="mt-4 bg-[#28483B] text-white hover:bg-black rounded-xl px-8 h-11 text-xs font-bold uppercase tracking-wider"
                  >
                    Chiudi
                  </Button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                    <div className="space-y-1">
                      <label className="text-[10px] font-bold uppercase tracking-wider text-gray-500">
                        Ragione Sociale / Frantoio *
                      </label>
                      <Input
                        name="companyName"
                        placeholder="es. Frantoio Oleario Rossi s.r.l."
                        required
                        className="h-11 rounded-lg border-gray-200 bg-gray-50/70 focus:bg-white text-sm"
                      />
                    </div>
                    <div className="space-y-1">
                      <label className="text-[10px] font-bold uppercase tracking-wider text-gray-500">
                        Partita IVA *
                      </label>
                      <Input
                        name="vatNumber"
                        placeholder="IT01234567890"
                        required
                        onChange={() => {
                          if (vatError) setVatError(null);
                        }}
                        aria-invalid={!!vatError}
                        className={`h-11 rounded-lg bg-gray-50/70 focus:bg-white text-sm ${
                          vatError ? 'border-red-500 focus-visible:ring-red-500' : 'border-gray-200'
                        }`}
                      />
                      {vatError ? (
                        <p className="text-[11px] font-semibold text-red-600 leading-tight">
                          {vatError}
                        </p>
                      ) : (
                        <p className="text-[10px] text-gray-400">11 cifre (con o senza prefisso IT)</p>
                      )}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                    <div className="space-y-1">
                      <label className="text-[10px] font-bold uppercase tracking-wider text-gray-500">
                        Nome Referente *
                      </label>
                      <Input
                        name="fullName"
                        placeholder="Mario Rossi"
                        required
                        className="h-11 rounded-lg border-gray-200 bg-gray-50/70 focus:bg-white text-sm"
                      />
                    </div>
                    <div className="space-y-1">
                      <label className="text-[10px] font-bold uppercase tracking-wider text-gray-500">
                        Email Aziendale *
                      </label>
                      <Input
                        name="email"
                        type="email"
                        placeholder="info@frantoiorossi.it"
                        required
                        className="h-11 rounded-lg border-gray-200 bg-gray-50/70 focus:bg-white text-sm"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                    <div className="space-y-1">
                      <label className="text-[10px] font-bold uppercase tracking-wider text-gray-500">
                        Telefono / WhatsApp *
                      </label>
                      <Input
                        name="phone"
                        type="tel"
                        placeholder="+39 333 1234567"
                        required
                        className="h-11 rounded-lg border-gray-200 bg-gray-50/70 focus:bg-white text-sm"
                      />
                    </div>
                    <div className="space-y-1">
                      <label className="text-[10px] font-bold uppercase tracking-wider text-gray-500">
                        Comune e Regione *
                      </label>
                      <Input
                        name="location"
                        placeholder="es. Andria, Puglia"
                        required
                        className="h-11 rounded-lg border-gray-200 bg-gray-50/70 focus:bg-white text-sm"
                      />
                    </div>
                  </div>

                  <div className="space-y-1">
                    <label className="text-[10px] font-bold uppercase tracking-wider text-gray-500">
                      Certificazioni (BIO, DOP, IGP, Monocultivar...)
                    </label>
                    <Input
                      name="certifications"
                      placeholder="es. Biologico, DOP Dauno, Coratina 100%"
                      className="h-11 rounded-lg border-gray-200 bg-gray-50/70 focus:bg-white text-sm"
                    />
                  </div>

                  <div className="space-y-1">
                    <label className="text-[10px] font-bold uppercase tracking-wider text-gray-500">
                      Messaggio o Note (Opzionale)
                    </label>
                    <Textarea
                      name="message"
                      placeholder="Raccontaci la storia del frantoio, tecnologia usata, ettari, cultivar o certificazioni..."
                      className="min-h-[70px] rounded-lg border-gray-200 bg-gray-50/70 focus:bg-white text-sm p-3"
                    />
                  </div>

                  {submitError && (
                    <p className="text-xs font-semibold text-red-600 bg-red-50 border border-red-200 rounded-lg px-3 py-2">
                      {submitError}
                    </p>
                  )}

                  <Button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full h-12 bg-[#28483B] text-white hover:bg-black rounded-xl text-xs font-black uppercase tracking-widest shadow-md transition-all disabled:opacity-50 mt-2"
                  >
                    {isSubmitting ? <Loader2 className="h-4 w-4 animate-spin mr-2" /> : null}
                    {isSubmitting ? 'Invio in corso...' : 'Invia Candidatura Gratuita'}
                  </Button>
                  <p className="text-[10px] text-center text-gray-400">
                    I tuoi dati saranno trattati nel rispetto della privacy e inviati al team di
                    EvooMade.
                  </p>
                </form>
              )}
            </div>
          </div>
        </DialogContent>
      </Dialog>

      {/* Main Hero Banner */}
      <section className="min-h-[72vh] flex items-center pt-10 pb-16 bg-gradient-to-b from-[#ebdabc]/30 via-[#fcfaf7] to-[#fcfaf7] border-b border-gray-100">
        <div className="container mx-auto px-5 sm:px-8 lg:px-12">
          <div className="grid lg:grid-cols-12 gap-10 lg:gap-14 items-center">
            {/* Left: Headline & Value Prop */}
            <div className="lg:col-span-7 space-y-6">
              <div className="inline-flex items-center gap-2 bg-[#28483B]/8 border border-[#28483B]/15 px-3.5 py-1.5 rounded-full">
                <Sparkles className="h-3.5 w-3.5 text-[#C4622D]" />
                <span className="text-[10px] font-black uppercase tracking-[0.2em] text-[#28483B]">
                  Selezione Esclusiva • Primi 50 Produttori Italiani
                </span>
              </div>

              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black uppercase tracking-tight text-[#28483B] leading-[1.06]">
                Vendi il tuo Olio EVO Online.
              </h1>

              <p className="text-base sm:text-lg text-gray-600 leading-relaxed font-normal max-w-xl">
                Il marketplace d&apos;eccellenza per produzioni di Olio Extravergine d&apos;Oliva
                italiano. Selezioniamo le prime 50 aziende offrendo vetrina digitale, dashboard
                ordini, spedizioni personalizzate e assistente IA per i tuoi testi.
              </p>

              {/* Trust Pills */}
              <div className="flex flex-wrap gap-2.5 pt-1">
                <div className="flex items-center gap-2 bg-white border border-gray-200/80 shadow-xs px-3.5 py-2 rounded-xl text-[#28483B]">
                  <Sparkles className="h-4 w-4 text-[#C4622D]" />
                  <span className="text-xs font-bold uppercase tracking-wider">
                    Top 50 a Numero Chiuso
                  </span>
                </div>
                <div className="flex items-center gap-2 bg-white border border-gray-200/80 shadow-xs px-3.5 py-2 rounded-xl text-[#28483B]">
                  <Shield className="h-4 w-4 text-[#C4622D]" />
                  <span className="text-xs font-bold uppercase tracking-wider">
                    Zero Costi Fissi
                  </span>
                </div>
                <div className="flex items-center gap-2 bg-white border border-gray-200/80 shadow-xs px-3.5 py-2 rounded-xl text-[#28483B]">
                  <Zap className="h-4 w-4 text-[#C4622D]" />
                  <span className="text-xs font-bold uppercase tracking-wider">
                    Paghi Solo se Vendi
                  </span>
                </div>
              </div>

              {/* Call to Action Button */}
              <div className="pt-3 flex items-center">
                <a
                  href="#piattaforma"
                  className="h-14 px-8 rounded-2xl bg-[#28483B] hover:bg-black text-white shadow-xl shadow-[#28483B]/20 inline-flex items-center justify-center gap-2.5 text-xs font-black uppercase tracking-widest transition-all hover:scale-[1.02]"
                >
                  <span>Scopri la Piattaforma</span>
                  <ArrowRight className="h-4 w-4" />
                </a>
              </div>

              <p className="text-xs text-gray-500 flex items-center gap-1.5 pt-1">
                <Lock className="h-3.5 w-3.5 text-gray-400 shrink-0" />
                <span>
                  Configurazione assistita gratuita • Accesso su valutazione requisiti (max 50
                  produttori)
                </span>
              </p>
            </div>

            {/* Right: Clean, High-impact Value Card */}
            <div className="lg:col-span-5">
              <div className="bg-white rounded-3xl p-6 sm:p-8 shadow-xl border border-gray-100 text-[#131f16] space-y-5">
                <div className="flex items-center justify-between border-b pb-4">
                  <div>
                    <p className="text-[10px] font-black uppercase tracking-widest text-muted-foreground">
                      EvooMade per i Frantoi
                    </p>
                    <h3 className="text-lg font-bold text-[#28483B]">
                      Tutto in un&apos;unica piattaforma
                    </h3>
                  </div>
                  <span className="inline-flex h-2.5 w-2.5 rounded-full bg-emerald-500 animate-pulse" />
                </div>

                <div className="space-y-4">
                  <div className="flex items-start gap-3">
                    <div className="h-8 w-8 rounded-lg bg-[#28483B]/10 flex items-center justify-center shrink-0 mt-0.5 text-[#28483B]">
                      <Store className="h-4 w-4" />
                    </div>
                    <div>
                      <p className="text-sm font-bold text-[#28483B]">
                        Vetrina Digitale &amp; Assistente IA
                      </p>
                      <p className="text-xs text-muted-foreground">
                        La storia del tuo frantoio, analisi chimiche, cultivar, certificazioni e
                        descrizioni SEO generate dall&apos;IA.
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <div className="h-8 w-8 rounded-lg bg-[#28483B]/10 flex items-center justify-center shrink-0 mt-0.5 text-[#28483B]">
                      <Barcode className="h-4 w-4" />
                    </div>
                    <div>
                      <p className="text-sm font-bold text-[#28483B]">
                        Spedizioni &amp; Scanner Barcode Mobile
                      </p>
                      <p className="text-xs text-muted-foreground">
                        Tariffe personalizzate Italia/Estero (o preset in 1 clic) e verifica
                        tracking inquadrando l&apos;etichetta con lo smartphone.
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <div className="h-8 w-8 rounded-lg bg-[#28483B]/10 flex items-center justify-center shrink-0 mt-0.5 text-[#28483B]">
                      <CreditCard className="h-4 w-4" />
                    </div>
                    <div>
                      <p className="text-sm font-bold text-[#28483B]">
                        Pagamenti Garantiti &amp; B2C + B2B
                      </p>
                      <p className="text-xs text-muted-foreground">
                        Vendi sia ai privati che a ristoranti e buyer all&apos;ingrosso con
                        accredito diretto sul tuo IBAN tramite Stripe Connect.
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <div className="h-8 w-8 rounded-lg bg-[#28483B]/10 flex items-center justify-center shrink-0 mt-0.5 text-[#28483B]">
                      <Sparkles className="h-4 w-4" />
                    </div>
                    <div>
                      <p className="text-sm font-bold text-[#28483B]">
                        Sponsorizzazioni &amp; Zero Costi Fissi
                      </p>
                      <p className="text-xs text-muted-foreground">
                        Zero canoni mensili, zero spese di inserimento. Promuovi i tuoi oli
                        migliori in Home Page e nelle ricerche quando vuoi.
                      </p>
                    </div>
                  </div>
                </div>

                <div className="pt-2">
                  <Button
                    onClick={openDialog}
                    className="w-full h-12 bg-[#C4622D] hover:bg-[#a65225] text-white rounded-xl text-xs font-bold uppercase tracking-widest shadow-lg shadow-[#C4622D]/20 transition-all hover:scale-[1.01]"
                  >
                    Invia Candidatura Gratuita
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section 1: Come Funziona (3 Simple Steps) */}
      <section
        id="come-funziona"
        className="py-20 sm:py-24 px-5 sm:px-8 lg:px-12 bg-white border-b border-gray-100 scroll-mt-20"
      >
        <div className="container mx-auto max-w-5xl">
          <div className="text-center max-w-2xl mx-auto mb-14 space-y-3">
            <Badge
              variant="outline"
              className="border-[#28483B]/20 text-[#28483B] px-3.5 py-1 uppercase font-bold text-[10px] tracking-widest"
            >
              Processo Semplice
            </Badge>
            <h2 className="text-3xl sm:text-4xl font-black uppercase tracking-tight text-[#28483B]">
              Come Funziona per il Produttore
            </h2>
            <p className="text-muted-foreground text-sm sm:text-base leading-relaxed">
              Tre semplici passaggi per iniziare a vendere senza complessità tecniche o
              burocratiche.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-7">
            <div className="p-7 rounded-2xl bg-[#fcfaf7] border border-gray-100 space-y-4">
              <span className="text-4xl font-black text-[#28483B]/15">01</span>
              <h3 className="text-lg font-bold text-[#28483B]">Candidati &amp; Configura</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">
                Compila il modulo di candidatura in pochi secondi. Il nostro team valuterà i
                requisiti del tuo frantoio e ti contatterà entro 48 ore per configurare
                gratuitamente la tua vetrina digitale, caricando insieme a te foto, descrizioni,
                analisi chimiche, cultivar, certificazioni e tariffe di spedizione.
              </p>
            </div>

            <div className="p-7 rounded-2xl bg-[#fcfaf7] border border-gray-100 space-y-4">
              <span className="text-4xl font-black text-[#28483B]/15">02</span>
              <h3 className="text-lg font-bold text-[#28483B]">Ricevi gli Ordini</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">
                Quando un cliente acquista il tuo olio online, ricevi una notifica immediata via
                email e nella tua dashboard dedicata. Troverai subito tutti i dettagli
                dell&apos;acquisto, il riepilogo delle bottiglie ordinate, i dati completi del
                destinatario e la distinta pronta per preparare il pacco.
              </p>
            </div>

            <div className="p-7 rounded-2xl bg-[#fcfaf7] border border-gray-100 space-y-4">
              <span className="text-4xl font-black text-[#28483B]/15">03</span>
              <h3 className="text-lg font-bold text-[#28483B]">Spedisci &amp; Incassa</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">
                Una volta ricevuto l&apos;ordine, spedisci e inserisci il codice nella tua pagina
                ordini inquadrando semplicemente il tracking dell&apos;etichetta con lo scanner
                dello smartphone. La spedizione risulterà avviata e, alla presa in carico del
                corriere, Stripe trasferirà direttamente l&apos;accredito sul tuo conto.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Section 2: Full Platform Showcase (All 9 Sections from /sell-your-olive-oil) */}
      <section
        id="piattaforma"
        className="py-20 sm:py-28 px-5 sm:px-8 lg:px-12 bg-[#fcfaf7] border-b border-gray-100 scroll-mt-20"
      >
        <div className="container mx-auto max-w-6xl space-y-14 sm:space-y-20">
          <div className="text-center max-w-3xl mx-auto space-y-3">
            <Badge
              variant="outline"
              className="border-[#28483B]/20 text-[#28483B] px-3.5 py-1 uppercase font-bold text-[10px] tracking-widest"
            >
              Gli Strumenti della Piattaforma
            </Badge>
            <h2 className="text-3xl sm:text-4xl font-black uppercase tracking-tight text-[#28483B]">
              Vetrina, IA SEO, Logistica e Dashboard Completa
            </h2>
            <p className="text-muted-foreground text-sm sm:text-base leading-relaxed">
              Nessun costo fisso. Paghi solo quando vendi. Zero rischio, massima visibilità per il
              tuo brand oleario.
            </p>
          </div>

          {/* 1. Vetrina Aziendale Dedicata */}
          <div className="bg-white rounded-3xl p-6 sm:p-10 md:p-12 border border-gray-100 shadow-sm grid grid-cols-1 md:grid-cols-2 gap-10 items-center">
            <div className="order-2 md:order-1 space-y-4">
              <div className="h-12 w-12 rounded-2xl bg-[#28483B]/10 flex items-center justify-center text-[#28483B]">
                <Store className="w-6 h-6" />
              </div>
              <h3 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#28483B]">
                Vetrina Aziendale Dedicata: Digitalizzazione dell&apos;Agricoltura
              </h3>
              <p className="text-muted-foreground leading-relaxed">
                Non una semplice lista prodotti, ma il tuo spazio digitale per raccontare la storia
                della tua terra e valorizzare la qualità del tuo Olio EVO direttamente ai
                consumatori finali.
              </p>
            </div>
            <div className="order-1 md:order-2 bg-[#fcfaf7] p-5 sm:p-6 rounded-2xl border border-gray-100">
              <Card className="overflow-hidden border border-[#28483B]/15 shadow-md">
                <div className="h-28 bg-gradient-to-r from-[#28483B] via-[#3d634f] to-[#567d62] flex items-end justify-end p-3">
                  <Badge className="bg-[#ebdabc] text-[#28483B] border-none text-[10px] font-bold">
                    100% Italiano • Verificato VIES
                  </Badge>
                </div>
                <div className="p-5 relative text-center">
                  <div className="w-20 h-20 rounded-full bg-[#28483B] text-[#ebdabc] font-black text-xl flex items-center justify-center absolute -top-10 left-1/2 -translate-x-1/2 border-4 border-white shadow-md">
                    AR
                  </div>
                  <CardTitle className="mt-10 text-lg text-[#28483B]">
                    La Tua Azienda Agricola Online
                  </CardTitle>
                  <p className="text-xs font-semibold text-muted-foreground mt-1">Puglia, Italia</p>
                  <p className="text-xs sm:text-sm text-gray-600 mt-3 leading-relaxed">
                    Racconta il tuo metodo di coltivazione e molitura. Valorizza le tue cultivar
                    tipiche (Coratina, Ogliarola, Peranzana).
                  </p>
                </div>
              </Card>
            </div>
          </div>

          {/* 2. Local SEO & Filtri */}
          <div className="bg-white rounded-3xl p-6 sm:p-10 md:p-12 border border-gray-100 shadow-sm grid grid-cols-1 md:grid-cols-2 gap-10 items-center">
            <div className="bg-[#fcfaf7] p-5 sm:p-6 rounded-2xl border border-gray-100">
              <div className="bg-white p-5 rounded-xl shadow-sm border border-gray-100 flex flex-col sm:flex-row gap-5">
                <div className="w-full sm:w-2/5 space-y-4">
                  <h4 className="font-bold text-sm flex items-center text-[#28483B]">
                    <Filter className="w-4 h-4 mr-2" />
                    Filtri SEO
                  </h4>
                  <div className="space-y-2">
                    <p className="text-xs font-semibold text-gray-700">Cultivar</p>
                    <div className="flex items-center text-xs text-gray-600 gap-2">
                      <span className="h-3.5 w-3.5 rounded border border-gray-300 inline-block" />
                      <span>Coratina</span>
                    </div>
                    <div className="flex items-center text-xs text-[#28483B] font-semibold gap-2">
                      <span className="h-3.5 w-3.5 rounded bg-[#28483B] text-white inline-flex items-center justify-center">
                        <Check className="h-2.5 w-2.5" />
                      </span>
                      <span>Ogliarola</span>
                    </div>
                  </div>
                  <div className="space-y-1.5">
                    <p className="text-xs font-semibold text-gray-700">Prezzo</p>
                    <div className="h-2 bg-gray-200 rounded-full overflow-hidden">
                      <div className="h-full w-3/5 bg-[#28483B] rounded-full" />
                    </div>
                  </div>
                </div>
                <div className="w-full sm:w-3/5 grid grid-cols-1 gap-3">
                  <Card className="flex items-center p-3 border-gray-100 shadow-xs">
                    <div className="w-11 h-11 bg-[#ebdabc]/60 rounded-lg mr-3 shrink-0 flex items-center justify-center text-[#28483B]">
                      <ShoppingBag className="h-5 w-5" />
                    </div>
                    <div>
                      <p className="text-xs font-bold text-[#28483B]">
                        Olio Extravergine 100% Italiano
                      </p>
                      <p className="text-[11px] text-muted-foreground">Produzione Propria</p>
                    </div>
                  </Card>
                  <Card className="flex items-center p-3 border-gray-100 shadow-xs">
                    <div className="w-11 h-11 bg-[#28483B]/10 rounded-lg mr-3 shrink-0 flex items-center justify-center text-[#28483B]">
                      <ShieldCheck className="h-5 w-5" />
                    </div>
                    <div>
                      <p className="text-xs font-bold text-[#28483B]">Olio BIO Certificato</p>
                      <p className="text-[11px] text-muted-foreground">Frantoio Artigianale</p>
                    </div>
                  </Card>
                </div>
              </div>
            </div>
            <div className="space-y-4">
              <div className="h-12 w-12 rounded-2xl bg-[#28483B]/10 flex items-center justify-center text-[#28483B]">
                <Search className="w-6 h-6" />
              </div>
              <h3 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#28483B]">
                Fatti Scoprire: Local SEO per l&apos;Olio Italiano
              </h3>
              <p className="text-muted-foreground leading-relaxed">
                I clienti possono trovarti facilmente grazie ai filtri per parole chiave, per
                cultivar, zona di produzione (Puglia, Toscana, Sicilia, ecc.), metodo di molitura e
                certificazioni (DOP, IGP, BIO). Ottimizziamo la tua presenza per chi cerca qualità
                certificata online.
              </p>
            </div>
          </div>

          {/* 3. Scheda Prodotto */}
          <div className="bg-white rounded-3xl p-6 sm:p-10 md:p-12 border border-gray-100 shadow-sm grid grid-cols-1 md:grid-cols-2 gap-10 items-center">
            <div className="order-2 md:order-1 space-y-4">
              <div className="h-12 w-12 rounded-2xl bg-[#28483B]/10 flex items-center justify-center text-[#28483B]">
                <ShoppingBag className="w-6 h-6" />
              </div>
              <h3 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#28483B]">
                Una Scheda Prodotto che Valorizza il tuo EVO
              </h3>
              <p className="text-muted-foreground leading-relaxed">
                Spazio per immagini di alta qualità, descrizioni tecniche, analisi chimiche e
                bollini di certificazione. Ogni elemento è studiato per trasformare l&apos;utente
                in un cliente fedele del tuo brand.
              </p>
            </div>
            <div className="order-1 md:order-2 bg-[#fcfaf7] p-5 sm:p-6 rounded-2xl border border-gray-100">
              <div className="bg-white p-5 rounded-xl shadow-sm border border-gray-100">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 items-center">
                  <div className="bg-gradient-to-br from-[#ebdabc]/70 to-[#28483B]/15 aspect-square rounded-xl flex flex-col items-center justify-center p-4 text-center">
                    <Sparkles className="h-8 w-8 text-[#28483B] mb-2" />
                    <span className="text-[11px] font-bold uppercase tracking-wider text-[#28483B]">
                      Acidità 0.18% • Perossidi 6.2
                    </span>
                    <span className="text-[10px] text-muted-foreground mt-1">
                      Polifenoli certificati
                    </span>
                  </div>
                  <div className="space-y-3">
                    <h4 className="text-lg font-bold text-[#28483B] leading-snug">
                      Olio Extravergine di qualità
                    </h4>
                    <p className="text-xs text-muted-foreground">Scheda Tecnica Dettagliata</p>
                    <p className="text-lg font-black text-[#131f16]">€18.50</p>
                    <div className="flex flex-wrap gap-1.5">
                      <Badge
                        variant="secondary"
                        className="bg-[#28483B]/10 text-[#28483B] border-none text-[10px]"
                      >
                        D.O.P.
                      </Badge>
                      <Badge
                        variant="secondary"
                        className="bg-[#28483B]/10 text-[#28483B] border-none text-[10px]"
                      >
                        BIO
                      </Badge>
                      <Badge
                        variant="secondary"
                        className="bg-[#ebdabc] text-[#28483B] border-none text-[10px]"
                      >
                        500ml / 5L
                      </Badge>
                    </div>
                    <div className="w-full py-2 px-3 rounded-lg bg-[#28483B] text-white text-center text-xs font-bold">
                      Aggiungi al Carrello
                    </div>
                  </div>
                </div>
                <p className="text-xs text-muted-foreground mt-4">
                  Descrizioni ricche di parole chiave pertinenti per scalare le classifiche di
                  ricerca e attirare buyer interessati.
                </p>
              </div>
            </div>
          </div>

          {/* 4. Assistente IA SEO */}
          <div className="bg-white rounded-3xl p-6 sm:p-10 md:p-12 border border-gray-100 shadow-sm grid grid-cols-1 md:grid-cols-2 gap-10 items-center">
            <div className="bg-[#fcfaf7] p-5 sm:p-6 rounded-2xl border border-gray-100">
              <Card className="border-gray-100 shadow-sm">
                <CardHeader className="pb-3">
                  <CardTitle className="flex items-center text-base text-[#28483B]">
                    <Sparkles className="w-5 h-5 mr-2 text-[#C4622D]" />
                    Assistente IA SEO
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  <p className="text-xs font-semibold text-gray-700">
                    Inserisci alcune parole chiave:
                  </p>
                  <div className="flex flex-wrap gap-2">
                    <Badge variant="outline" className="border-[#28483B]/25 text-[#28483B]">
                      fruttato intenso
                    </Badge>
                    <Badge variant="outline" className="border-[#28483B]/25 text-[#28483B]">
                      biologico
                    </Badge>
                    <Badge variant="outline" className="border-[#28483B]/25 text-[#28483B]">
                      raccolta a mano
                    </Badge>
                  </div>
                  <p className="text-xs font-semibold text-gray-700 pt-1">
                    Descrizione ottimizzata generata:
                  </p>
                  <div className="border border-[#28483B]/15 rounded-xl p-3.5 text-xs sm:text-sm bg-[#fcfaf7] italic text-gray-700 leading-relaxed">
                    &ldquo;Scopri l&apos;autentico sapore italiano con il nostro Olio EVO
                    Biologico, estratto a freddo da olive selezionate e raccolte a mano. Un profilo
                    fruttato intenso ideale per intenditori della dieta mediterranea.&rdquo;
                  </div>
                </CardContent>
              </Card>
            </div>
            <div className="space-y-4">
              <div className="h-12 w-12 rounded-2xl bg-[#28483B]/10 flex items-center justify-center text-[#28483B]">
                <Cpu className="w-6 h-6" />
              </div>
              <h3 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#28483B]">
                Copywriting SEO Scritto per il tuo Olio EVO
              </h3>
              <p className="text-muted-foreground leading-relaxed">
                Non perdere tempo a scrivere. Il nostro assistente IA integrato trasforma le
                caratteristiche del tuo olio in descrizioni accattivanti e perfettamente indicizzate
                per i motori di ricerca, dando valore al tuo lavoro agricolo.
              </p>
            </div>
          </div>

          {/* 5. Logistica & Tariffe Spedizione */}
          <div className="bg-white rounded-3xl p-6 sm:p-10 md:p-12 border border-gray-100 shadow-sm grid grid-cols-1 md:grid-cols-2 gap-10 items-center">
            <div className="order-2 md:order-1 space-y-4">
              <div className="h-12 w-12 rounded-2xl bg-[#28483B]/10 flex items-center justify-center text-[#28483B]">
                <Truck className="w-6 h-6" />
              </div>
              <h3 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#28483B]">
                Logistica Integrata: Spedizioni Olio in Sicurezza
              </h3>
              <p className="text-muted-foreground leading-relaxed">
                Controlla i tuoi costi di spedizione per l&apos;Italia e per l&apos;estero. Offri la
                spedizione gratuita per ordini superiori a una certa soglia e usa la nostra
                integrazione con Shippo per il tracciamento verificato e la massima trasparenza.
              </p>
              <p className="text-xs font-semibold text-[#28483B] bg-[#ebdabc]/40 border border-[#28483B]/10 rounded-xl px-4 py-2.5">
                Novità: configura le fasce peso Italia ed Europa in 1 solo clic con i preset pronti
                in dashboard.
              </p>
            </div>
            <div className="order-1 md:order-2 bg-[#fcfaf7] p-5 sm:p-6 rounded-2xl border border-gray-100">
              <Card className="border-gray-100 shadow-sm">
                <CardHeader className="pb-3">
                  <CardTitle className="text-base text-[#28483B]">
                    Gestione Tariffe Spedizione
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  <div className="flex flex-wrap justify-between items-center gap-2 p-3.5 border border-gray-100 rounded-xl bg-white">
                    <p className="font-bold text-sm flex items-center text-[#28483B]">
                      <Globe className="w-4 h-4 mr-2" />
                      Italia
                    </p>
                    <div className="flex items-center gap-2">
                      <span className="font-bold text-sm">€8.00</span>
                      <Badge className="bg-[#ebdabc] text-[#28483B] border-none text-[10px] font-bold">
                        Gratis sopra €79
                      </Badge>
                    </div>
                  </div>
                  <div className="flex justify-between items-center p-3.5 border border-gray-100 rounded-xl bg-[#fcfaf7]">
                    <p className="font-bold text-sm flex items-center text-[#28483B]">
                      <Globe className="w-4 h-4 mr-2" />
                      Estero
                    </p>
                    <span className="font-semibold text-xs text-muted-foreground">
                      Personalizzato
                    </span>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>

          {/* 6. Sponsorizzazione Prodotti & Massima Visibilità */}
          <div
            id="sponsorship"
            className="bg-gradient-to-b from-[#ebdabc]/35 via-white to-white border border-[#28483B]/15 rounded-3xl p-6 sm:p-10 md:p-14 scroll-mt-24 shadow-sm"
          >
            <div className="text-center max-w-3xl mx-auto mb-10 space-y-3">
              <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#28483B]/10 text-[#28483B] text-[10px] font-black uppercase tracking-widest">
                <Sparkles className="w-3.5 h-3.5 text-[#C4622D]" />
                <span>Piani Flessibili di Promozione</span>
              </div>
              <h3 className="text-2xl sm:text-4xl font-black uppercase tracking-tight text-[#28483B]">
                Sponsorizzazione Prodotti &amp; Massima Visibilità
              </h3>
              <p className="text-muted-foreground text-sm sm:text-base leading-relaxed">
                Metti in risalto i tuoi oli d&apos;eccellenza e raggiungi migliaia di acquirenti
                qualificati grazie agli strumenti di sponsorizzazione dedicati ai produttori.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
              <Card className="bg-white border border-[#28483B]/10 shadow-sm rounded-2xl">
                <CardHeader className="pb-2">
                  <div className="w-11 h-11 rounded-xl bg-[#28483B]/10 flex items-center justify-center text-[#28483B] mb-2">
                    <Sparkles className="w-5 h-5" />
                  </div>
                  <CardTitle className="text-base font-bold text-[#28483B]">
                    Vetrina in Home Page
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    I tuoi prodotti sponsorizzati appaiono nella sezione &ldquo;Consigliati per
                    Te&rdquo; direttamente in home page per catturare subito l&apos;attenzione.
                  </p>
                </CardContent>
              </Card>

              <Card className="bg-white border border-[#28483B]/10 shadow-sm rounded-2xl">
                <CardHeader className="pb-2">
                  <div className="w-11 h-11 rounded-xl bg-[#28483B]/10 flex items-center justify-center text-[#28483B] mb-2">
                    <Search className="w-5 h-5" />
                  </div>
                  <CardTitle className="text-base font-bold text-[#28483B]">
                    Top Ranking nelle Ricerche
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    Posizionamento prioritario in cima ai risultati di ricerca con badge ufficiale
                    &ldquo;Sponsorizzato&rdquo;, conforme alle norme P2B.
                  </p>
                </CardContent>
              </Card>

              <Card className="bg-white border border-[#28483B]/10 shadow-sm rounded-2xl">
                <CardHeader className="pb-2">
                  <div className="w-11 h-11 rounded-xl bg-[#28483B]/10 flex items-center justify-center text-[#28483B] mb-2">
                    <BarChart2 className="w-5 h-5" />
                  </div>
                  <CardTitle className="text-base font-bold text-[#28483B]">
                    Attivazione Semplice dalla Dashboard
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    Gestisci tutto dalla tua area Prodotti: seleziona la data di inizio e scegli
                    piani flessibili da 7, 14 o 30 giorni con pagamento sicuro Stripe.
                  </p>
                </CardContent>
              </Card>
            </div>

            <div className="bg-[#fcfaf7] rounded-2xl p-5 sm:p-6 border border-[#28483B]/10 flex flex-col md:flex-row items-center justify-between gap-5">
              <div className="flex flex-col sm:flex-row items-center gap-3 text-center sm:text-left">
                <span className="text-xs font-bold uppercase tracking-wider text-gray-700">
                  Piani Flessibili di Promozione:
                </span>
                <div className="flex flex-wrap justify-center gap-2">
                  <Badge className="bg-[#28483B]/10 text-[#28483B] border-none font-bold">
                    7 Giorni
                  </Badge>
                  <Badge className="bg-[#28483B]/10 text-[#28483B] border-none font-bold">
                    14 Giorni
                  </Badge>
                  <Badge className="bg-[#28483B]/10 text-[#28483B] border-none font-bold">
                    30 Giorni
                  </Badge>
                </div>
              </div>
              <Button
                onClick={openDialog}
                className="bg-[#28483B] hover:bg-black text-white rounded-full font-bold text-xs uppercase tracking-wider px-7 shadow-md"
              >
                Candidati come Produttore
              </Button>
            </div>
          </div>

          {/* 7. Dashboard Produttore All-in-One */}
          <div className="bg-white rounded-3xl p-6 sm:p-10 md:p-12 border border-gray-100 shadow-sm grid grid-cols-1 md:grid-cols-2 gap-10 items-center">
            <div className="order-2 md:order-1 space-y-4">
              <div className="h-12 w-12 rounded-2xl bg-[#28483B]/10 flex items-center justify-center text-[#28483B]">
                <BarChart2 className="w-6 h-6" />
              </div>
              <h3 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#28483B]">
                Gestione Totale della Tua Azienda Agricola
              </h3>
              <p className="text-muted-foreground leading-relaxed">
                Un&apos;unica dashboard per gestire ordini, pagamenti, spedizioni e cataloghi.
                Progettata per agricoltori e frantoiani che hanno bisogno di strumenti semplici ma
                potenti per la vendita B2C e B2B.
              </p>
            </div>
            <div className="order-1 md:order-2 bg-[#fcfaf7] p-5 sm:p-6 rounded-2xl border border-gray-100">
              <Card className="border-gray-100 shadow-sm">
                <CardHeader className="pb-3">
                  <CardTitle className="text-base text-[#28483B]">Dashboard Produttore</CardTitle>
                  <CardDescription>Monitoraggio vendite e ordini</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div>
                    <p className="text-xs font-semibold mb-2 text-gray-700">
                      Crescita del Brand (Analytics)
                    </p>
                    <div className="h-24 w-full bg-[#fcfaf7] border border-gray-100 rounded-xl flex items-end p-2.5 gap-2">
                      <div className="flex-1 h-1/3 bg-[#28483B]/25 rounded-t-md" />
                      <div className="flex-1 h-2/3 bg-[#28483B]/45 rounded-t-md" />
                      <div className="flex-1 h-1/2 bg-[#C4622D]/70 rounded-t-md" />
                      <div className="flex-1 h-5/6 bg-[#28483B] rounded-t-md" />
                    </div>
                  </div>
                  <div className="flex justify-between items-center p-3 border border-[#28483B]/15 rounded-xl bg-[#28483B]/5">
                    <p className="font-bold text-xs sm:text-sm text-[#28483B]">
                      Nuovo Ordine Ricevuto
                    </p>
                    <Badge className="bg-[#ebdabc] text-[#28483B] border-none font-bold text-[10px]">
                      In Attesa
                    </Badge>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>

          {/* 8. Dalla Molitura alla Vendita */}
          <div className="bg-white rounded-3xl p-8 sm:p-12 border border-gray-100 shadow-sm text-center">
            <h3 className="text-2xl sm:text-3xl font-black uppercase tracking-tight text-[#28483B] mb-10">
              Dalla Molitura alla Vendita: Semplifichiamo tutto
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div className="flex flex-col items-center space-y-3">
                <div className="h-12 w-12 rounded-2xl bg-[#28483B]/10 flex items-center justify-center text-[#28483B]">
                  <UploadCloud className="w-6 h-6" />
                </div>
                <h4 className="font-bold text-lg text-[#28483B]">Upload Prodotti Veloce</h4>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  Carica il tuo catalogo oli in pochi istanti con interfacce ottimizzate per mobile
                  e desktop.
                </p>
              </div>
              <div className="flex flex-col items-center space-y-3">
                <div className="h-12 w-12 rounded-2xl bg-[#28483B]/10 flex items-center justify-center text-[#28483B]">
                  <PackageCheck className="w-6 h-6" />
                </div>
                <h4 className="font-bold text-lg text-[#28483B]">Ordini Gestiti in Sicurezza</h4>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  Pagamenti sicuri e garantiti. Monitora lo stato di ogni bottiglia dalla spedizione
                  alla consegna.
                </p>
              </div>
              <div className="flex flex-col items-center space-y-3">
                <div className="h-12 w-12 rounded-2xl bg-[#28483B]/10 flex items-center justify-center text-[#28483B]">
                  <LifeBuoy className="w-6 h-6" />
                </div>
                <h4 className="font-bold text-lg text-[#28483B]">Supporto alla Vendita</h4>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  Assistenza dedicata per aiutarti a ottimizzare le tue schede e aumentare le
                  vendite del tuo olio.
                </p>
              </div>
            </div>
          </div>

          {/* 9. Pagamenti Diretti Stripe Connect */}
          <div className="bg-white rounded-3xl p-6 sm:p-10 md:p-12 border border-gray-100 shadow-sm grid grid-cols-1 md:grid-cols-2 gap-10 items-center">
            <div className="bg-[#fcfaf7] p-5 sm:p-6 rounded-2xl border border-gray-100">
              <Card className="text-center border-gray-100 shadow-sm">
                <CardHeader className="pb-2">
                  <div className="w-12 h-12 rounded-2xl bg-[#28483B]/10 text-[#28483B] flex items-center justify-center mx-auto mb-3">
                    <Landmark className="w-6 h-6" />
                  </div>
                  <CardTitle className="text-lg text-[#28483B]">
                    Pagamenti Diretti tramite Stripe
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    Pagamenti veloci e sicuri. Integriamo Stripe per garantirti accrediti diretti
                    sul tuo conto corrente aziendale.
                  </p>
                  <div className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-[#635BFF]/10 text-[#635BFF] font-extrabold text-sm">
                    <span>stripe</span>
                    <Lock className="h-3.5 w-3.5" />
                    <span className="text-[11px] font-semibold">Connect</span>
                  </div>
                  <div>
                    <Button
                      onClick={openDialog}
                      variant="outline"
                      className="border-[#28483B] text-[#28483B] hover:bg-[#28483B] hover:text-white rounded-full text-xs font-bold uppercase tracking-wider"
                    >
                      Richiedi Accesso Produttori
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </div>
            <div className="space-y-4">
              <div className="h-12 w-12 rounded-2xl bg-[#28483B]/10 flex items-center justify-center text-[#28483B]">
                <Check className="w-6 h-6" />
              </div>
              <h3 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#28483B]">
                Sicurezza, Trasparenza, Agricoltura 4.0
              </h3>
              <p className="text-muted-foreground leading-relaxed">
                Nessuna attesa infinita per i pagamenti. Grazie alla partnership con Stripe, i
                guadagni arrivano direttamente sul tuo conto bancario in modo protetto, mentre la
                piattaforma gestisce la trasparenza per i clienti finali.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Section 3: Vantaggi (Perché EvooMade) */}
      <section id="vantaggi" className="py-20 sm:py-24 px-5 sm:px-8 lg:px-12 bg-white scroll-mt-20">
        <div className="container mx-auto max-w-5xl">
          <div className="text-center max-w-2xl mx-auto mb-14 space-y-3">
            <Badge
              variant="outline"
              className="border-[#28483B]/20 text-[#28483B] px-3.5 py-1 uppercase font-bold text-[10px] tracking-widest"
            >
              Selezione Riservata • I Primi 50 Produttori
            </Badge>
            <h2 className="text-3xl sm:text-4xl font-black uppercase tracking-tight text-[#28483B]">
              Perché Vendere su EvooMade
            </h2>
            <p className="text-muted-foreground text-sm sm:text-base leading-relaxed">
              Costruito appositamente per le esigenze dei frantoi artigianali e dei produttori
              agricoli italiani.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 gap-6">
            <Card className="border border-gray-100 shadow-xs rounded-2xl bg-[#fcfaf7] p-6 sm:p-8 space-y-3">
              <div className="h-12 w-12 rounded-xl bg-[#28483B]/10 flex items-center justify-center text-[#28483B] mb-2">
                <ShieldCheck className="h-6 w-6" />
              </div>
              <h3 className="text-lg font-bold text-[#28483B]">Zero Costi Fissi</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">
                Nessun abbonamento mensile né costo di iscrizione. Tratteniamo una commissione
                trasparente solo sul venduto effettivo.
              </p>
            </Card>

            <Card className="border border-gray-100 shadow-xs rounded-2xl bg-[#fcfaf7] p-6 sm:p-8 space-y-3">
              <div className="h-12 w-12 rounded-xl bg-[#28483B]/10 flex items-center justify-center text-[#28483B] mb-2">
                <Barcode className="h-6 w-6" />
              </div>
              <h3 className="text-lg font-bold text-[#28483B]">Scanner Barcode Integrato</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">
                Dimentica l&apos;inserimento manuale di lunghi numeri di spedizione: basta la
                fotocamera del tuo cellulare per scansionare e verificare l&apos;etichetta del
                pacco in un secondo.
              </p>
            </Card>

            <Card className="border border-gray-100 shadow-xs rounded-2xl bg-[#fcfaf7] p-6 sm:p-8 space-y-3">
              <div className="h-12 w-12 rounded-xl bg-[#28483B]/10 flex items-center justify-center text-[#28483B] mb-2">
                <CreditCard className="h-6 w-6" />
              </div>
              <h3 className="text-lg font-bold text-[#28483B]">Pagamenti Rapidi e Sicuri</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">
                Grazie a Stripe Connect, le transazioni sono crittografate e il pagamento viene
                trasferito in maniera trasparente e puntuale sul tuo IBAN.
              </p>
            </Card>

            <Card className="border border-gray-100 shadow-xs rounded-2xl bg-[#fcfaf7] p-6 sm:p-8 space-y-3">
              <div className="h-12 w-12 rounded-xl bg-[#28483B]/10 flex items-center justify-center text-[#28483B] mb-2">
                <Truck className="h-6 w-6" />
              </div>
              <h3 className="text-lg font-bold text-[#28483B]">Spedisci con i Tuoi Accordi</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">
                Configuri le tue tariffe di spedizione e condizioni di vendita, avendo piena libertà
                sui termini e sulle policy di spedizione. Tu pensi a imballare l&apos;olio, noi
                gestiamo tutto il resto.
              </p>
            </Card>
          </div>
        </div>
      </section>

      {/* Section 4: Final Call to Action */}
      <section className="py-20 px-5 sm:px-8 lg:px-12 bg-[#fcfaf7] border-t border-gray-100">
        <div className="container mx-auto max-w-4xl">
          <div className="bg-[#28483B] rounded-3xl p-8 sm:p-14 text-center text-white space-y-6 shadow-2xl relative overflow-hidden">
            <div className="relative z-10 space-y-4 max-w-2xl mx-auto">
              <Badge className="bg-[#ebdabc] text-[#28483B] border-none px-4 py-1 text-[10px] font-black uppercase tracking-widest">
                Inizia Subito
              </Badge>
              <h2 className="text-3xl sm:text-4xl font-black uppercase tracking-tight leading-tight">
                Pronto a far crescere la tua Azienda Agricola?
              </h2>
              <p className="text-sm sm:text-base text-white/75 leading-relaxed font-normal">
                Unisciti alla filiera corta dell&apos;Olio EVO 100% italiano. Invia la tua
                candidatura oggi stesso: valuteremo la tua azienda e ti ricontatteremo entro 48 ore
                lavorative.
              </p>
              <div className="pt-4">
                <Button
                  onClick={openDialog}
                  size="lg"
                  className="h-14 px-10 bg-[#C4622D] hover:bg-[#a65225] text-white rounded-full text-xs font-black uppercase tracking-widest shadow-xl transition-all hover:scale-105"
                >
                  Candidati Ora Gratuito
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Standalone Footer */}
      <footer className="bg-[#ebdabc] text-[#28483B] py-16 sm:py-20 px-6 lg:px-12 border-t border-[#28483B]/10">
        <div className="container mx-auto">
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12 sm:gap-16 mb-14">
            <div className="md:col-span-2 space-y-4">
              <Link href="/" className="inline-block">
                <LogoFooter />
              </Link>
              <p className="text-sm leading-relaxed max-w-md font-medium text-[#28483B]/80">
                Connettiamo frantoi, agricoltori e aziende italiane d&apos;eccellenza con acquirenti
                in tutto il mondo con l&apos;obiettivo di promuovere la tradizione dell&apos;Olio
                Extra Vergine di Oliva 100% italiano.
              </p>
            </div>

            <div>
              <h5 className="text-[#28483B] text-xs font-black uppercase tracking-widest mb-6">
                Note Legali
              </h5>
              <ul className="space-y-3.5 text-sm font-medium text-[#28483B]/80">
                <li>
                  <button
                    type="button"
                    onClick={() => setActiveModal('terms')}
                    className="hover:text-black transition-colors text-left"
                  >
                    Condizioni di Vendita
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => setActiveModal('privacy')}
                    className="hover:text-black transition-colors text-left"
                  >
                    Privacy Policy
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => setActiveModal('cookies')}
                    className="hover:text-black transition-colors text-left"
                  >
                    Cookie Policy
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => setActiveModal('legal')}
                    className="hover:text-black transition-colors text-left"
                  >
                    Legale e Trasparenza
                  </button>
                </li>
              </ul>
            </div>

            <div>
              <h5 className="text-[#28483B] text-xs font-black uppercase tracking-widest mb-6">
                Assistenza Venditori
              </h5>
              <ul className="space-y-3.5 text-sm font-medium text-[#28483B]/80">
                <li>
                  <span className="block text-xs text-[#28483B]/70 mb-0.5">Hai una domanda?</span>
                  <a
                    href="mailto:info@evoomade.com?subject=Richiesta%20Informazioni%20Produttori%20-%20EvooMade"
                    onClick={() => {
                      if (typeof navigator !== 'undefined' && navigator.clipboard) {
                        navigator.clipboard.writeText('info@evoomade.com').catch(() => {});
                        setEmailCopied(true);
                        setTimeout(() => setEmailCopied(false), 2500);
                      }
                    }}
                    className="text-[#28483B] hover:text-black underline underline-offset-4 transition-colors text-left inline-flex items-center gap-2 font-semibold"
                  >
                    <span>info@evoomade.com</span>
                    {emailCopied && (
                      <span className="text-[10px] font-bold uppercase tracking-wider bg-[#28483B] text-white px-2 py-0.5 rounded-full no-underline">
                        Copiata!
                      </span>
                    )}
                  </a>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => setActiveModal('wholesale')}
                    className="hover:text-black transition-colors text-left"
                  >
                    Wholesale
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => setActiveModal('returns')}
                    className="hover:text-black transition-colors text-left"
                  >
                    Resi e Rimborsi
                  </button>
                </li>
              </ul>
            </div>
          </div>

          <div className="pt-8 border-t border-[#28483B]/15 text-[10px] uppercase font-bold tracking-[0.2em] flex flex-col sm:flex-row justify-between items-center gap-4 text-[#28483B]/70">
            <p>© {new Date().getFullYear()} EvooMade • P.IVA 04504950710</p>
            <p>Piattaforma Olio Extra Vergine di Oliva 100% Italiano</p>
          </div>
        </div>
      </footer>

      <LaunchLegalModals
        type={activeModal}
        isOpen={!!activeModal}
        onClose={() => setActiveModal(null)}
      />
    </div>
  );
}

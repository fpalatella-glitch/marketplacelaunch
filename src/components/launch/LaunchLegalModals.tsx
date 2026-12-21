'use client';

import React from 'react';
import {
    Dialog,
    DialogContent,
    DialogHeader,
    DialogTitle,
    DialogDescription,
} from '@/components/ui/dialog';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import { 
    FileText, 
    Shield, 
    Cookie, 
    Scale, 
    Truck, 
    Building2, 
    Info, 
    ShieldCheck, 
    Handshake, 
    Gavel, 
    UserCircle, 
    List, 
    BarChart2, 
    CreditCard, 
    Clock, 
    Book, 
    GitCommit, 
    Copyright, 
    ShieldBan, 
    User, 
    Briefcase, 
    Award, 
    ShoppingCart, 
    MessageSquare, 
    Percent, 
    Landmark, 
    CheckSquare, 
    AlertCircle, 
    TrendingUp, 
    ShieldQuestion, 
    Users, 
    Settings, 
    Zap as ZapIcon
} from 'lucide-react';

interface LegalModalProps {
    type: 'terms' | 'privacy' | 'cookies' | 'legal' | 'wholesale' | 'returns' | null;
    isOpen: boolean;
    onClose: () => void;
}

export function LaunchLegalModals({ type, isOpen, onClose }: LegalModalProps) {
    if (!type) return null;

    const titles = {
        terms: "Termini e Condizioni",
        privacy: "Privacy Policy",
        cookies: "Cookie Policy",
        legal: "Legal & Transparency",
        wholesale: "Programma Wholesale",
        returns: "Resi e Rimborsi"
    };

    return (
        <Dialog open={isOpen} onOpenChange={(open) => !open && onClose()}>
            <DialogContent className="max-w-5xl w-[95vw] h-[90vh] p-0 overflow-hidden bg-white rounded-[32px] border-none shadow-2xl">
                <DialogHeader className="p-8 pb-4 border-b border-gray-100 flex flex-row items-center gap-4">
                    <div className="h-12 w-12 rounded-2xl bg-[#28483B] flex items-center justify-center shrink-0 shadow-lg">
                        {type === 'terms' && <FileText className="h-6 w-6 text-[#ebdabc]" />}
                        {type === 'privacy' && <Shield className="h-6 w-6 text-[#ebdabc]" />}
                        {type === 'cookies' && <Cookie className="h-6 w-6 text-[#ebdabc]" />}
                        {type === 'legal' && <Scale className="h-6 w-6 text-[#ebdabc]" />}
                        {type === 'wholesale' && <Building2 className="h-6 w-6 text-[#ebdabc]" />}
                        {type === 'returns' && <Truck className="h-6 w-6 text-[#ebdabc]" />}
                    </div>
                    <div>
                        <DialogTitle className="text-2xl font-black uppercase tracking-tight text-[#28483B] leading-none mb-1">
                            {titles[type]}
                        </DialogTitle>
                        <DialogDescription className="text-xs font-bold uppercase tracking-widest text-gray-400">
                            EvooMade Marketplace
                        </DialogDescription>
                    </div>
                </DialogHeader>

                <ScrollArea className="flex-1 h-[calc(90vh-100px)]">
                    <div className="p-8">
                        {type === 'terms' && <TermsContent />}
                        {type === 'privacy' && <PrivacyContent />}
                        {type === 'cookies' && <CookieContent />}
                        {type === 'legal' && <LegalContent />}
                        {type === 'wholesale' && <WholesaleContent />}
                        {type === 'returns' && <ReturnsContent />}
                    </div>
                </ScrollArea>
            </DialogContent>
        </Dialog>
    );
}

function TermsContent() {
    return (
        <div className="container mx-auto px-4 py-4">
            <div className="text-center mb-12">
                <h1 className="text-4xl font-bold tracking-tight">Termini e Condizioni</h1>
                <p className="mt-4 text-lg text-muted-foreground">Ultimo aggiornamento: 5 Ottobre 2026</p>
            </div>

            <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
                <Card className="flex flex-col">
                    <CardHeader><CardTitle className="flex items-center gap-2 text-lg"><FileText className="w-5 h-5 text-primary" />1. Introduzione</CardTitle></CardHeader>
                    <CardContent className="space-y-4 flex-grow text-sm"><p>Benvenuto su EvooMade! I presenti Termini regolano l'accesso e l'utilizzo della nostra piattaforma marketplace. Accedendo al servizio, l'utente accetta di essere vincolato dalle presenti condizioni.</p></CardContent>
                </Card>

                <Card className="flex flex-col">
                    <CardHeader><CardTitle className="flex items-center gap-2 text-lg"><Shield className="w-5 h-5 text-primary" />2. Utilizzo dei servizi</CardTitle></CardHeader>
                    <CardContent className="space-y-4 flex-grow text-sm"><p>L'utente si impegna a utilizzare i servizi esclusivamente per scopi leciti e conformi alle normative europee e nazionali applicabili.</p></CardContent>
                </Card>

                <Card className="flex flex-col">
                    <CardHeader><CardTitle className="flex items-center gap-2 text-lg"><Copyright className="w-5 h-5 text-primary" />3. Proprietà intellettuale</CardTitle></CardHeader>
                    <CardContent className="space-y-4 flex-grow text-sm"><p>I contenuti, il marchio, la grafica e le funzionalità software della piattaforma sono di proprietà esclusiva di EvooMade e dei relativi licenziatari.</p></CardContent>
                </Card>

                <Card className="flex flex-col">
                    <CardHeader><CardTitle className="flex items-center gap-2 text-lg"><ShieldBan className="w-5 h-5 text-primary" />4. Limitazione di responsabilità</CardTitle></CardHeader>
                    <CardContent className="space-y-4 flex-grow text-sm"><p>EvooMade risponde unicamente del corretto funzionamento tecnologico dei propri servizi digitali. Restano salvi i casi inderogabili di dolo o colpa grave e i diritti previsti dal Codice del Consumo.</p></CardContent>
                </Card>

                <Card className="flex flex-col">
                    <CardHeader><CardTitle className="flex items-center gap-2 text-lg"><Gavel className="w-5 h-5 text-primary" />5. Legge applicabile</CardTitle></CardHeader>
                    <CardContent className="space-y-4 flex-grow text-sm"><p>I presenti Termini sono regolati dalla legge italiana, con applicazione della giurisdizione a tutela del consumatore per i residenti nell'UE.</p></CardContent>
                </Card>

                <Card className="flex flex-col">
                    <CardHeader><CardTitle className="flex items-center gap-2 text-lg"><GitCommit className="w-5 h-5 text-primary" />6. Modifiche contrattuali</CardTitle></CardHeader>
                    <CardContent className="space-y-4 flex-grow text-sm"><p>Eventuali aggiornamenti contrattuali saranno pubblicati con data di revisione e non avranno effetto retroattivo sugli ordini già conclusi.</p></CardContent>
                </Card>

                <Card className="flex flex-col">
                    <CardHeader><CardTitle className="flex items-center gap-2 text-lg"><Info className="w-5 h-5 text-primary" />7. Modello Marketplace</CardTitle></CardHeader>
                    <CardContent className="space-y-4 flex-grow text-sm"><p>EvooMade mette in contatto produttori e frantoi italiani con acquirenti. Il contratto di vendita si conclude direttamente ed esclusivamente tra Venditore e Acquirente.</p></CardContent>
                </Card>

                <Card className="flex flex-col">
                    <CardHeader><CardTitle className="flex items-center gap-2 text-lg"><ShieldQuestion className="w-5 h-5 text-primary" />8. Ruolo di EvooMade</CardTitle></CardHeader>
                    <CardContent className="space-y-4 flex-grow text-sm"><p>EvooMade fornisce esclusivamente l'infrastruttura tecnologica. I prodotti sono commercializzati, imballati e spediti in piena autonomia dai singoli produttori.</p></CardContent>
                </Card>

                <Card className="flex flex-col">
                    <CardHeader><CardTitle className="flex items-center gap-2 text-lg"><Users className="w-5 h-5 text-primary" />9. Account Utenti</CardTitle></CardHeader>
                    <CardContent className="space-y-4 flex-grow text-sm"><p>Gli utenti possono registrarsi per gestire gli ordini oppure acquistare in modalità ospite (senza registrazione).</p></CardContent>
                </Card>

                <Card className="flex flex-col">
                    <CardHeader><CardTitle className="flex items-center gap-2 text-lg"><User className="w-5 h-5 text-primary" />10. Account Venditori</CardTitle></CardHeader>
                    <CardContent className="space-y-4 flex-grow text-sm"><p>L'accesso ai venditori è soggetto a verifica anagrafica e fiscale (Partita IVA / VIES) prima dell'abilitazione alla pubblicazione dei prodotti.</p></CardContent>
                </Card>

                <Card className="flex flex-col">
                    <CardHeader><CardTitle className="flex items-center gap-2 text-lg"><Briefcase className="w-5 h-5 text-primary" />10-bis. Condizioni Venditori (P2B)</CardTitle></CardHeader>
                    <CardContent className="space-y-4 flex-grow text-sm"><p>Ai sensi del Reg. (UE) 2019/1150 (P2B), i venditori operano secondo condizioni trasparenti con preavviso di 15 giorni per variazioni tariffarie e motivazione scritta per sospensioni.</p></CardContent>
                </Card>

                <Card className="flex flex-col">
                    <CardHeader><CardTitle className="flex items-center gap-2 text-lg"><Award className="w-5 h-5 text-primary" />11. Certificazioni Dichiarate</CardTitle></CardHeader>
                    <CardContent className="space-y-4 flex-grow text-sm"><p>Le certificazioni (DOP, IGP, BIO) sono dichiarate sotto l'esclusiva responsabilità del Venditore, che ne detiene la titolarità rilasciata dagli organismi preposti.</p></CardContent>
                </Card>

                <Card className="flex flex-col">
                    <CardHeader><CardTitle className="flex items-center gap-2 text-lg"><ShoppingCart className="w-5 h-5 text-primary" />13. Ordini e Pagamenti (Stripe Connect)</CardTitle></CardHeader>
                    <CardContent className="space-y-4 flex-grow text-sm"><p>I pagamenti sono elaborati in modo sicuro tramite Stripe Connect con trasferimento diretto ai produttori al netto della commissione di intermediazione.</p></CardContent>
                </Card>

                <Card className="flex flex-col">
                    <CardHeader><CardTitle className="flex items-center gap-2 text-lg"><Truck className="w-5 h-5 text-primary" />14. Spedizioni</CardTitle></CardHeader>
                    <CardContent className="space-y-4 flex-grow text-sm"><p>Le spedizioni sono gestite dai singoli Venditori con tracciamento verificato tramite integrazione Shippo.</p></CardContent>
                </Card>

                <Card className="flex flex-col">
                    <CardHeader><CardTitle className="flex items-center gap-2 text-lg"><MessageSquare className="w-5 h-5 text-primary" />15. Resi e Diritto di Recesso</CardTitle></CardHeader>
                    <CardContent className="space-y-4 flex-grow text-sm"><p>Il recesso si esercita entro 14 giorni per merce integra. Ai sensi dell'art. 59 lett. e) Codice del Consumo, il recesso è escluso per bottiglie aperte o stappate dopo la consegna.</p></CardContent>
                </Card>

                <Card className="flex flex-col">
                    <CardHeader><CardTitle className="flex items-center gap-2 text-lg"><Percent className="w-5 h-5 text-primary" />16. Commissioni di Servizio</CardTitle></CardHeader>
                    <CardContent className="space-y-4 flex-grow text-sm"><p>EvooMade percepisce una commissione per i servizi digitali di piattaforma, trattenuta direttamente all'atto della transazione.</p></CardContent>
                </Card>

                <Card className="flex flex-col">
                    <CardHeader><CardTitle className="flex items-center gap-2 text-lg"><Landmark className="w-5 h-5 text-primary" />19. Indipendenza del Progetto</CardTitle></CardHeader>
                    <CardContent className="space-y-4 flex-grow text-sm"><p>EvooMade è una piattaforma privata e indipendente per la valorizzazione dell'olio extravergine 100% italiano, non affiliata a enti pubblici.</p></CardContent>
                </Card>

                <Card className="flex flex-col">
                    <CardHeader><CardTitle className="flex items-center gap-2 text-lg"><CheckSquare className="w-5 h-5 text-primary" />26. Garanzia Legale di Conformità</CardTitle></CardHeader>
                    <CardContent className="space-y-4 flex-grow text-sm"><p>Tutti gli acquisti B2C sono coperti dalla garanzia legale di 24 mesi per difetti di conformità prestata direttamente dal Venditore.</p></CardContent>
                </Card>
            </div>
            
            <div className="mt-12 space-y-8">
                <Card>
                    <CardHeader><CardTitle className="flex items-center gap-2 text-lg"><AlertCircle className="w-5 h-5 text-primary" />Segnalazione Contenuti Illeciti (DSA Art. 16)</CardTitle></CardHeader>
                    <CardContent className="text-sm space-y-4">
                        <p>Eventuali segnalazioni relative a prodotti non conformi o violazioni di legge possono essere inoltrate via email a <a href="mailto:legal@evoomade.com" className="text-primary hover:underline font-semibold">legal@evoomade.com</a>.</p>
                    </CardContent>
                </Card>
            </div>
        </div>
    );
}

function PrivacyContent() {
    return (
        <div className="container mx-auto px-4 py-4">
            <div className="text-center mb-12">
                <h1 className="text-4xl font-bold tracking-tight">PRIVACY POLICY DI EVOOMADE</h1>
                <p className="mt-4 text-lg text-muted-foreground">Ultimo aggiornamento: 5 Ottobre 2026</p>
            </div>
            <p className='mb-8 text-center max-w-3xl mx-auto'>La presente Privacy Policy descrive le modalità di trattamento dei dati personali degli utenti che visitano e utilizzano il sito www.evoomade.it e il marketplace EvooMade.</p>

            <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
                <Card className="flex flex-col">
                    <CardHeader><CardTitle className="flex items-center gap-2 text-lg"><UserCircle className="w-5 h-5 text-primary" />1. Titolare del trattamento</CardTitle></CardHeader>
                    <CardContent className="space-y-4 flex-grow text-sm"><p>Il Titolare del trattamento è <strong>EvooMade di Francesco Palatella</strong>, P.IVA: 04504950710, Sede legale: Vieste-Foggia, Italia, Email: <a href="mailto:privacy@evoomade.com" className="text-primary hover:underline">privacy@evoomade.com</a>.</p></CardContent>
                </Card>

                <Card className="flex flex-col">
                    <CardHeader><CardTitle className="flex items-center gap-2 text-lg"><Shield className="w-5 h-5 text-primary" />2. Ruolo nel Trattamento</CardTitle></CardHeader>
                    <CardContent className="space-y-4 flex-grow text-sm"><p>EvooMade è Titolare per la gestione della Piattaforma. I Venditori terzi sono Titolari autonomi per la spedizione e fatturazione degli ordini. Stripe è Titolare autonomo per i pagamenti.</p></CardContent>
                </Card>

                <Card className="flex flex-col lg:col-span-1 md:col-span-2">
                    <CardHeader><CardTitle className="flex items-center gap-2 text-lg"><List className="w-5 h-5 text-primary" />3. Tipologie di Dati</CardTitle></CardHeader>
                    <CardContent className="space-y-4 flex-grow text-sm">
                        <h3 className="font-bold">a) Acquirenti</h3>
                        <p>Nome, email, telefono, indirizzo di spedizione, dati ordini e log di accesso.</p>
                        <h3 className="font-bold">b) Venditori</h3>
                        <p>Ragione sociale, P.IVA, sede, contatti, dati fiscali per adempimenti DAC7 e info prodotti.</p>
                    </CardContent>
                </Card>

                <Card className="flex flex-col md:col-span-2 lg:col-span-3">
                    <CardHeader><CardTitle className="flex items-center gap-2 text-lg"><BarChart2 className="w-5 h-5 text-primary" />4. Finalità e Base Giuridica</CardTitle></CardHeader>
                    <CardContent className="space-y-4">
                        <div className="overflow-x-auto">
                            <table className="w-full text-sm">
                                <thead className="bg-muted/50"><tr className="text-left"><th className="p-2">Finalità</th><th className="p-2">Base giuridica</th></tr></thead>
                                <tbody>
                                    <tr><td className="p-2 border-b">Creazione e gestione account / ordini</td><td className="p-2 border-b">Esecuzione contratto</td></tr>
                                    <tr><td className="p-2 border-b">Adempimenti fiscali e obblighi DAC7</td><td className="p-2 border-b">Obbligo legale</td></tr>
                                    <tr><td className="p-2 border-b">Sicurezza e prevenzione frodi</td><td className="p-2 border-b">Legittimo interesse</td></tr>
                                    <tr><td className="p-2 border-b">Newsletter e Tasting Club</td><td className="p-2 border-b">Consenso espresso</td></tr>
                                </tbody>
                            </table>
                        </div>
                    </CardContent>
                </Card>

                <Card className="flex flex-col">
                    <CardHeader><CardTitle className="flex items-center gap-2 text-lg"><CreditCard className="w-5 h-5 text-primary" />5. Pagamenti e Trasferimenti</CardTitle></CardHeader>
                    <CardContent className="space-y-4 flex-grow text-sm"><p>Pagamenti protetti gestiti da Stripe Connect. Trasferimenti internazionali garantiti da EU-US Data Privacy Framework e SCC.</p></CardContent>
                </Card>

                <Card className="flex flex-col">
                    <CardHeader><CardTitle className="flex items-center gap-2 text-lg"><Clock className="w-5 h-5 text-primary" />8. Conservazione Dati</CardTitle></CardHeader>
                    <CardContent className="space-y-4 flex-grow text-sm"><p>Dati fiscali e ordini: 10 anni (art. 2220 c.c.). Dati account: per la durata dell'account. Newsletter/Marketing: fino a revoca del consenso.</p></CardContent>
                </Card>

                <Card className="flex flex-col">
                    <CardHeader><CardTitle className="flex items-center gap-2 text-lg"><Book className="w-5 h-5 text-primary" />11. Diritti GDPR</CardTitle></CardHeader>
                    <CardContent className="space-y-4 flex-grow text-sm"><p>Accesso, rettifica, cancellazione, limitazione e opposizione. Richieste a: <a href="mailto:privacy@evoomade.com" className="text-primary hover:underline font-semibold">privacy@evoomade.com</a>.</p></CardContent>
                </Card>
            </div>
        </div>
    );
}

function CookieContent() {
    return (
        <div className="container mx-auto px-4 py-4">
            <div className="text-center mb-12">
                <h1 className="text-4xl font-bold tracking-tight">Cookie Policy di EvooMade</h1>
                <p className="mt-4 text-lg text-muted-foreground">Ultimo aggiornamento: 5 Ottobre 2026</p>
            </div>
            <div className="grid gap-8 md:grid-cols-2">
                <Card><CardHeader><CardTitle className="flex items-center gap-2 text-lg"><Cookie className="w-5 h-5 text-primary" />1. Cosa sono i cookie</CardTitle></CardHeader>
                <CardContent className="text-sm"><p>I cookie sono piccoli file di testo memorizzati nel browser dell'utente per garantire il funzionamento del sito, salvare le preferenze e raccogliere statistiche aggregate.</p></CardContent></Card>
                
                <Card><CardHeader><CardTitle className="flex items-center gap-2 text-lg"><Settings className="w-5 h-5 text-primary" />2. Tipologie utilizzate</CardTitle></CardHeader>
                <CardContent className="text-sm space-y-4">
                    <p><strong>Cookie tecnici:</strong> Necessari per login, carrello e sicurezza (non richiedono consenso).</p>
                    <p><strong>Cookie analitici (GA4):</strong> Statistiche aggregate in forma anonima (installati solo previo consenso).</p>
                </CardContent></Card>
            </div>
        </div>
    );
}

function LegalContent() {
    return (
        <div className="container mx-auto px-4 py-4">
            <div className="text-center mb-12">
                <h1 className="text-4xl font-bold tracking-tight">LEGAL & TRANSPARENCY</h1>
            </div>
            <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
                <Card><CardHeader><CardTitle className="flex items-center gap-2 text-lg"><Landmark className="w-5 h-5 text-primary" />1. Titolare</CardTitle></CardHeader>
                <CardContent className="text-sm"><p>EvooMade opera come fornitore di servizi della società dell’informazione ai sensi del D.Lgs. 70/2003 e del Regolamento DSA (UE) 2022/2065.</p></CardContent></Card>

                <Card><CardHeader><CardTitle className="flex items-center gap-2 text-lg"><Building2 className="w-5 h-5 text-primary" />2. Natura del Progetto</CardTitle></CardHeader>
                <CardContent className="text-sm"><p>EvooMade è una piattaforma privata e indipendente per la valorizzazione dell'olio extravergine 100% italiano, non affiliata a enti pubblici.</p></CardContent></Card>

                <Card><CardHeader><CardTitle className="flex items-center gap-2 text-lg"><TrendingUp className="w-5 h-5 text-primary" />Ranking e Ricerca</CardTitle></CardHeader>
                <CardContent className="text-sm"><p>L'ordine di visualizzazione è basato su criteri oggettivi: pertinenza della ricerca, completezza delle schede tecniche e affidabilità del venditore.</p></CardContent></Card>
            </div>
        </div>
    );
}

function WholesaleContent() {
    return (
        <div className="container mx-auto px-4 py-4">
            <div className="text-center mb-12">
                <h1 className="text-4xl font-bold tracking-tight">Sei un acquirente wholesale?</h1>
                <p className="mt-4 text-lg text-muted-foreground">Accedi a prezzi esclusivi e vantaggi dedicati per la tua attività.</p>
            </div>

            <div className="grid gap-8 md:grid-cols-3">
                <Card className="relative overflow-hidden">
                    <div className="absolute top-0 left-0 w-1 h-full bg-amber-500" />
                    <CardHeader><CardTitle className="flex items-center gap-2 text-lg"><ZapIcon className="w-5 h-5 text-amber-500" />Prezzi Wholesale</CardTitle></CardHeader>
                    <CardContent className="text-sm"><p>Sblocca prezzi speciali su tutto il catalogo di oli extravergine premium.</p></CardContent>
                </Card>

                <Card className="relative overflow-hidden">
                    <div className="absolute top-0 left-0 w-1 h-full bg-indigo-500" />
                    <CardHeader><CardTitle className="flex items-center gap-2 text-lg"><Building2 className="w-5 h-5 text-indigo-500" />Per ogni Dimensione</CardTitle></CardHeader>
                    <CardContent className="text-sm"><p>Che tu sia un piccolo ristorante o un grande distributore, abbiamo la soluzione per te.</p></CardContent>
                </Card>

                <Card className="relative overflow-hidden">
                    <div className="absolute top-0 left-0 w-1 h-full bg-emerald-500" />
                    <CardHeader><CardTitle className="flex items-center gap-2 text-lg"><ShieldCheck className="w-5 h-5 text-emerald-500" />Trasparenza</CardTitle></CardHeader>
                    <CardContent className="text-sm"><p>Nessun costo nascosto o contratti complessi. Solo ottimo olio al miglior prezzo.</p></CardContent>
                </Card>
            </div>

            <div className="mt-12">
                <h2 className="text-2xl font-bold text-center mb-8">Domande Frequenti</h2>
                <Accordion type="single" collapsible className="max-w-3xl mx-auto">
                    <AccordionItem value="item-1">
                        <AccordionTrigger>Requisiti per un account wholesale?</AccordionTrigger>
                        <AccordionContent className="text-sm">
                            <p>È necessaria una licenza commerciale valida. Accogliamo ristoranti, bar, hotel, negozi specializzati e distributori.</p>
                        </AccordionContent>
                    </AccordionItem>
                    <AccordionItem value="item-2">
                        <AccordionTrigger>Gestione IVA?</AccordionTrigger>
                        <AccordionContent className="text-sm">
                            <p>Per l'Italia si applica l'IVA al 4% o 22% a seconda della tipologia di prodotto. Per l'UE, con partita IVA valida (VIES), la transazione è intra-comunitaria non imponibile.</p>
                        </AccordionContent>
                    </AccordionItem>
                </Accordion>
            </div>
        </div>
    );
}

function ReturnsContent() {
    return (
        <div className="container mx-auto px-4 py-4">
            <div className="text-center mb-12">
                <h1 className="text-4xl font-bold tracking-tight">Resi e Rimborsi</h1>
                <p className="mt-4 text-lg text-muted-foreground">Tutto quello che c'è da sapere sul processo di reso e garanzie.</p>
            </div>
            
            <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
                <Card className="flex flex-col">
                    <CardHeader><CardTitle className="flex items-center gap-2 text-lg"><ShieldCheck className="w-5 h-5 text-primary" />Politica sui Resi</CardTitle></CardHeader>
                    <CardContent className="space-y-4 flex-grow text-sm">
                        <p>Ogni venditore indipendente gestisce le vendite nel rispetto delle tutele di legge (14 giorni di recesso su prodotti sigillati e 24 mesi di garanzia di conformità).</p>
                        <p>Se il venditore non spedisce entro 14 giorni, sarai automaticamente rimborsato.</p>
                    </CardContent>
                </Card>

                <Card className="flex flex-col bg-blue-50/50">
                    <CardHeader><CardTitle className="flex items-center gap-2 text-lg text-blue-800"><MessageSquare className="w-5 h-5" />Come Richiedere</CardTitle></CardHeader>
                    <CardContent className="space-y-4 flex-grow text-sm">
                        <ol className="list-decimal list-inside space-y-2">
                            <li>Vai allo storico ordini.</li>
                            <li>Clicca su "Segnala un Problema".</li>
                            <li>Fornisci motivazione e foto dell'eventuale difetto o danneggiamento.</li>
                        </ol>
                    </CardContent>
                </Card>

                <Card className="flex flex-col">
                    <CardHeader><CardTitle className="flex items-center gap-2 text-lg"><Scale className="w-5 h-5 text-amber-600" />Diritto di Recesso</CardTitle></CardHeader>
                    <CardContent className="space-y-4 flex-grow text-sm">
                        <p>Hai diritto di recedere entro 14 giorni. Ai sensi dell'art. 59 lett. e) Codice del Consumo, il recesso è escluso per bottiglie e confezioni alimentari aperte o stappate dopo la consegna.</p>
                    </CardContent>
                </Card>
            </div>

            <div className="mt-12">
                <Card className="bg-gray-50/50">
                    <CardHeader><CardTitle className="flex items-center gap-2 text-lg"><Handshake className="w-5 h-5 text-green-600" />Il nostro Ruolo e Assistenza</CardTitle></CardHeader>
                    <CardContent className="text-sm">
                        <p>EvooMade fornisce la piattaforma tecnologica. Se riscontri problemi o ritardi nella risposta del venditore, puoi scrivere al nostro team di supporto a <a href="mailto:support@evoomade.com" className="text-primary hover:underline font-semibold">support@evoomade.com</a>.</p>
                    </CardContent>
                </Card>
            </div>
        </div>
    );
}

import React, { useState } from 'react';
import { 
  ShieldCheck, 
  ShieldAlert, 
  Sparkles, 
  CheckCircle2, 
  Search, 
  Lock, 
  HelpCircle, 
  QrCode, 
  RefreshCw,
  Award,
  Calendar,
  Factory,
  Copy,
  AlertTriangle
} from 'lucide-react';
import { VALID_TEST_CODES } from '../data/brandData';
import { VerificationResult } from '../types';

interface AntiCounterfeitCheckerProps {
  lang: 'es' | 'en';
}

export const AntiCounterfeitChecker: React.FC<AntiCounterfeitCheckerProps> = ({ lang }) => {
  const [securityCode, setSecurityCode] = useState('');
  const [isVerifying, setIsVerifying] = useState(false);
  const [result, setResult] = useState<VerificationResult | null>(null);
  const [queryCounts, setQueryCounts] = useState<Record<string, number>>({});

  const sampleCodes = Object.keys(VALID_TEST_CODES);

  const t = {
    es: {
      badge: 'SISTEMA DE SEGURIDAD HOCO',
      title: 'Verificación Oficial Anti-Falsificación',
      subtitle: 'Protege tu inversión comprobando la autenticidad de tu producto HOCO mediante el código de seguridad de 16 dígitos grabado en la etiqueta holográfica del empaque.',
      inputPlaceholder: 'Ingresa el código (ej. HOCO-8899-2471-9012)',
      verifyBtn: 'Verificar Autenticidad Ahora',
      verifying: 'Consultando base de datos central de Shenzhen...',
      howToFind: '¿Cómo localizar el código de seguridad?',
      step1: 'Busca la etiqueta holográfica plateada en el reverso o lateral de la caja original.',
      step2: 'Rasca suavemente la capa plateada de seguridad con una moneda para revelar el código único.',
      step3: 'Introduce los 16 dígitos en esta plataforma oficial de verificación.',
      testCodesTitle: 'Códigos de Prueba Válidos (Haz clic para probar):',
      certTitle: 'CERTIFICADO OFICIAL DE AUTENTICIDAD HOCO',
      certSubtitle: 'Producto Original Verificado por el Servidor Central de Shenzhen',
      productName: 'Nombre del Producto:',
      modelSku: 'Modelo SKU:',
      batchNo: 'Lote de Fabricación:',
      prodDate: 'Fecha de Producción:',
      factoryPlant: 'Planta de Ensamblaje:',
      queryCountLabel: 'Número de Consultas de este Código:',
      firstQueryTime: 'Primera Consulta Registrada:',
      officialStamp: 'SELLO OFICIAL DE GARANTÍA HOCO TECHNOLOGY CO., LTD.',
      warningFakeTitle: 'ADVERTENCIA: CÓDIGO NO REGISTRADO O SOSPECHOSO',
      warningFakeDesc: 'El código introducido no coincide con ningún lote registrado en la base de datos de HOCO Technology. Podría tratarse de una copia no autorizada o un código mal escrito.',
      tryAgain: 'Probar otro código',
    },
    en: {
      badge: 'HOCO SECURITY SYSTEM',
      title: 'Official Anti-Counterfeit Verification',
      subtitle: 'Protect your purchase by checking the authenticity of your HOCO product using the 16-digit security code found under the packaging hologram scratch label.',
      inputPlaceholder: 'Enter security code (e.g. HOCO-8899-2471-9012)',
      verifyBtn: 'Verify Authenticity Now',
      verifying: 'Checking Shenzhen Central Database...',
      howToFind: 'How to find your security scratch code?',
      step1: 'Locate the silver holographic anti-counterfeit sticker on the retail packaging.',
      step2: 'Gently scratch the silver coating to reveal your unique 16-digit verification code.',
      step3: 'Enter the code into this official verification portal.',
      testCodesTitle: 'Valid Test Codes (Click to auto-fill):',
      certTitle: 'OFFICIAL HOCO CERTIFICATE OF AUTHENTICITY',
      certSubtitle: 'Genuine Product Verified by Shenzhen Central Database',
      productName: 'Product Name:',
      modelSku: 'Model SKU:',
      batchNo: 'Production Batch:',
      prodDate: 'Manufacturing Date:',
      factoryPlant: 'Assembly Plant:',
      queryCountLabel: 'Verification Count for this Code:',
      firstQueryTime: 'First Query Timestamp:',
      officialStamp: 'OFFICIAL SEAL OF HOCO TECHNOLOGY CO., LTD.',
      warningFakeTitle: 'WARNING: UNREGISTERED OR SUSPICIOUS CODE',
      warningFakeDesc: 'The entered code does not match any production batch in HOCO Technology records. It may be an unauthorized counterfeit or an invalid code.',
      tryAgain: 'Try another code',
    }
  }[lang];

  const handleVerify = (codeToTest?: string) => {
    const code = (codeToTest || securityCode).trim().toUpperCase();
    if (!code) return;

    setIsVerifying(true);
    setResult(null);

    setTimeout(() => {
      setIsVerifying(false);
      const currentCount = (queryCounts[code] || 0) + 1;
      setQueryCounts(prev => ({ ...prev, [code]: currentCount }));

      const matched = VALID_TEST_CODES[code];
      if (matched) {
        setResult({
          code,
          isValid: true,
          productName: matched.productName,
          sku: matched.sku,
          batchNumber: matched.batchNumber,
          productionDate: matched.productionDate,
          factoryCode: matched.factoryCode,
          queryCount: currentCount,
          firstQueryTime: new Date().toLocaleDateString(lang === 'es' ? 'es-ES' : 'en-US', {
            year: 'numeric',
            month: 'long',
            day: 'numeric',
            hour: '2-digit',
            minute: '2-digit'
          }),
          message: 'Producto Original y Genuino HOCO Technology.',
        });
      } else {
        setResult({
          code,
          isValid: false,
          queryCount: 1,
          message: 'Código de seguridad no encontrado.',
        });
      }
    }, 800);
  };

  return (
    <section className="py-16 bg-gradient-to-b from-white to-zinc-100 border-b border-zinc-200 relative overflow-hidden" id="section-verify">
      {/* Subtle background security patterns */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center max-w-3xl mx-auto space-y-3 mb-12">
          <span className="inline-flex items-center gap-1.5 text-xs font-black uppercase tracking-widest text-emerald-800 bg-emerald-100 px-3.5 py-1 rounded-full">
            <ShieldCheck className="w-4 h-4 text-emerald-600" />
            {t.badge}
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-zinc-950 tracking-tight">
            {t.title}
          </h2>
          <p className="text-zinc-600 text-sm sm:text-base leading-relaxed">
            {t.subtitle}
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Column: Verification Form */}
          <div className="lg:col-span-7 bg-white rounded-3xl p-6 sm:p-8 border border-zinc-200 shadow-lg space-y-6">
            <div className="space-y-3">
              <label htmlFor="security-code-input" className="block text-sm font-extrabold text-zinc-900">
                Código de Raspa & Verifica (16 dígitos):
              </label>

              <div className="relative">
                <input
                  id="security-code-input"
                  type="text"
                  value={securityCode}
                  onChange={(e) => setSecurityCode(e.target.value.toUpperCase())}
                  placeholder={t.inputPlaceholder}
                  className="w-full pl-4 pr-12 py-3.5 bg-zinc-50 border-2 border-zinc-300 focus:border-amber-400 focus:bg-white rounded-2xl text-base font-mono font-bold tracking-wider text-zinc-950 focus:outline-hidden transition-all uppercase"
                />
                <div className="absolute right-3.5 top-1/2 -translate-y-1/2 text-zinc-400">
                  <Lock className="w-5 h-5 text-amber-500" />
                </div>
              </div>

              <button
                id="btn-execute-verify"
                onClick={() => handleVerify()}
                disabled={!securityCode.trim() || isVerifying}
                className="w-full flex items-center justify-center gap-2 bg-zinc-950 hover:bg-amber-400 hover:text-zinc-950 text-white py-4 px-6 rounded-2xl font-extrabold text-sm shadow-md transition-all active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer"
              >
                {isVerifying ? (
                  <>
                    <RefreshCw className="w-4 h-4 animate-spin text-amber-400" />
                    <span>{t.verifying}</span>
                  </>
                ) : (
                  <>
                    <ShieldCheck className="w-5 h-5 text-amber-400" />
                    <span>{t.verifyBtn}</span>
                  </>
                )}
              </button>
            </div>

            {/* Quick Test Sample Codes Bar */}
            <div className="p-4 bg-amber-50/70 border border-amber-200 rounded-2xl space-y-2">
              <div className="flex items-center gap-1.5 text-xs font-bold text-amber-950">
                <Sparkles className="w-4 h-4 text-amber-600" />
                <span>{t.testCodesTitle}</span>
              </div>
              <div className="flex flex-wrap gap-2">
                {sampleCodes.map((code, idx) => (
                  <button
                    key={idx}
                    id={`btn-sample-code-${idx}`}
                    onClick={() => {
                      setSecurityCode(code);
                      handleVerify(code);
                    }}
                    className="text-xs font-mono font-semibold bg-white border border-amber-300 text-amber-900 px-2.5 py-1.5 rounded-lg hover:bg-amber-100 transition-colors shadow-2xs cursor-pointer flex items-center gap-1"
                  >
                    <span>{code}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* Verification Result Outcome Box */}
            {result && (
              <div className={`p-6 rounded-2xl border-2 transition-all ${
                result.isValid 
                  ? 'bg-emerald-50/80 border-emerald-500 text-emerald-950' 
                  : 'bg-rose-50/80 border-rose-500 text-rose-950'
              }`}>
                {result.isValid ? (
                  <div className="space-y-4">
                    <div className="flex items-start gap-3">
                      <div className="w-12 h-12 rounded-2xl bg-emerald-600 text-white flex items-center justify-center shrink-0 shadow-md">
                        <CheckCircle2 className="w-7 h-7" />
                      </div>
                      <div>
                        <span className="text-xs font-black uppercase tracking-wider text-emerald-700">
                          CERTIFICADO VÁLIDO #100% ORIGINAL
                        </span>
                        <h3 className="text-lg font-black text-emerald-900 leading-tight">
                          {t.certTitle}
                        </h3>
                        <p className="text-xs text-emerald-700 mt-0.5">
                          {t.certSubtitle}
                        </p>
                      </div>
                    </div>

                    <div className="bg-white/90 p-4 rounded-xl border border-emerald-200 text-xs space-y-2 font-medium">
                      <div className="flex justify-between py-1 border-b border-emerald-100">
                        <span className="text-zinc-500">{t.productName}</span>
                        <strong className="text-zinc-950 font-bold">{result.productName}</strong>
                      </div>
                      <div className="flex justify-between py-1 border-b border-emerald-100">
                        <span className="text-zinc-500">{t.modelSku}</span>
                        <strong className="text-zinc-950 font-mono font-bold">{result.sku}</strong>
                      </div>
                      <div className="flex justify-between py-1 border-b border-emerald-100">
                        <span className="text-zinc-500">{t.batchNo}</span>
                        <strong className="text-zinc-950 font-mono">{result.batchNumber}</strong>
                      </div>
                      <div className="flex justify-between py-1 border-b border-emerald-100">
                        <span className="text-zinc-500">{t.prodDate}</span>
                        <strong className="text-zinc-950">{result.productionDate}</strong>
                      </div>
                      <div className="flex justify-between py-1 border-b border-emerald-100">
                        <span className="text-zinc-500">{t.factoryPlant}</span>
                        <strong className="text-zinc-950 font-mono">{result.factoryCode}</strong>
                      </div>
                      <div className="flex justify-between py-1">
                        <span className="text-zinc-500">{t.queryCountLabel}</span>
                        <span className={`font-bold px-2 py-0.5 rounded-full ${
                          result.queryCount === 1 ? 'bg-emerald-100 text-emerald-800' : 'bg-amber-100 text-amber-800'
                        }`}>
                          {result.queryCount === 1 ? '1ra Consulta (Nuevo / Genuino)' : `${result.queryCount} Consultas registradas`}
                        </span>
                      </div>
                    </div>

                    <div className="text-[11px] text-emerald-800/80 text-center font-mono font-bold">
                      {t.officialStamp}
                    </div>
                  </div>
                ) : (
                  <div className="space-y-3">
                    <div className="flex items-start gap-3">
                      <div className="w-12 h-12 rounded-2xl bg-rose-600 text-white flex items-center justify-center shrink-0 shadow-md">
                        <AlertTriangle className="w-7 h-7" />
                      </div>
                      <div>
                        <h3 className="text-lg font-black text-rose-900 leading-tight">
                          {t.warningFakeTitle}
                        </h3>
                        <p className="text-xs text-rose-700 mt-1 leading-relaxed">
                          {t.warningFakeDesc}
                        </p>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            )}
          </div>

          {/* Right Column: Hologram Instruction Guide */}
          <div className="lg:col-span-5 bg-zinc-950 text-white rounded-3xl p-6 sm:p-8 border border-zinc-800 space-y-6">
            <div className="flex items-center gap-2">
              <QrCode className="w-5 h-5 text-amber-400" />
              <h3 className="font-extrabold text-lg text-white">
                {t.howToFind}
              </h3>
            </div>

            {/* Visual Box Sticker Mockup */}
            <div className="bg-zinc-900 border border-zinc-700/80 rounded-2xl p-5 relative overflow-hidden shadow-inner">
              <div className="flex items-center justify-between border-b border-zinc-800 pb-3 mb-3">
                <div className="flex items-center gap-2">
                  <span className="w-6 h-6 rounded-md bg-amber-400 text-zinc-950 font-black text-xs flex items-center justify-center">h.</span>
                  <span className="text-xs font-bold font-mono tracking-widest text-zinc-300">HOCO. ORIGINAL SEAL</span>
                </div>
                <Award className="w-4 h-4 text-amber-400" />
              </div>

              <div className="space-y-2 text-center py-2">
                <div className="text-[11px] text-zinc-400 uppercase tracking-widest">
                  SCRATCH OFF COATING FOR CODE
                </div>
                <div className="bg-linear-to-r from-zinc-400 via-zinc-200 to-zinc-400 text-zinc-950 py-2.5 px-4 rounded-xl font-mono font-black text-sm tracking-widest border border-zinc-300 shadow-sm animate-pulse-glow">
                  HOCO-••••-••••-••••
                </div>
                <div className="text-[10px] text-zinc-500 font-mono">
                  VERIFY AT WWW.HOCOTECH.COM/SECURITY
                </div>
              </div>
            </div>

            {/* Instruction Steps */}
            <div className="space-y-3 text-xs text-zinc-300">
              <div className="flex items-start gap-3">
                <span className="w-5 h-5 rounded-full bg-amber-400 text-zinc-950 font-bold flex items-center justify-center text-[11px] shrink-0 mt-0.5">1</span>
                <p>{t.step1}</p>
              </div>
              <div className="flex items-start gap-3">
                <span className="w-5 h-5 rounded-full bg-amber-400 text-zinc-950 font-bold flex items-center justify-center text-[11px] shrink-0 mt-0.5">2</span>
                <p>{t.step2}</p>
              </div>
              <div className="flex items-start gap-3">
                <span className="w-5 h-5 rounded-full bg-amber-400 text-zinc-950 font-bold flex items-center justify-center text-[11px] shrink-0 mt-0.5">3</span>
                <p>{t.step3}</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

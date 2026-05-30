import React, { useState, useEffect } from 'react';
import { Calculator, HelpCircle, AlertCircle, Info } from 'lucide-react';

interface MortgageCalculatorProps {
  propertyPrice: number;
}

export const MortgageCalculator: React.FC<MortgageCalculatorProps> = ({ propertyPrice }) => {
  const [price, setPrice] = useState<number>(propertyPrice);
  const [downPaymentPercent, setDownPaymentPercent] = useState<number>(20);
  const [interestRate, setInterestRate] = useState<number>(3.5);
  const [termYears, setTermYears] = useState<number>(30);
  const [monthlyPayment, setMonthlyPayment] = useState<number>(0);
  const [totalInterest, setTotalInterest] = useState<number>(0);
  const [totalCost, setTotalCost] = useState<number>(0);

  // Sync with prop if it changes
  useEffect(() => {
    setPrice(propertyPrice);
  }, [propertyPrice]);

  const downPaymentAmount = price * (downPaymentPercent / 100);
  const loanAmount = price - downPaymentAmount;

  useEffect(() => {
    // Formula for monthly payments
    const r = interestRate / 100 / 12; // monthly interest rate
    const n = termYears * 12; // number of payments

    if (r === 0) {
      setMonthlyPayment(loanAmount / n);
      setTotalInterest(0);
      setTotalCost(loanAmount);
    } else {
      const payment = (loanAmount * r * Math.pow(1 + r, n)) / (Math.pow(1 + r, n) - 1);
      const total = payment * n;
      const interest = total - loanAmount;

      setMonthlyPayment(Number.isFinite(payment) ? payment : 0);
      setTotalInterest(Number.isFinite(interest) ? interest : 0);
      setTotalCost(Number.isFinite(total) ? total : 0);
    }
  }, [price, downPaymentPercent, interestRate, termYears]);

  return (
    <div id="mortgage-calc" className="rounded-2xl border border-zinc-150 bg-stone-50 p-6">
      <div className="flex items-center gap-2 mb-4">
        <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-stone-100 text-stone-900">
          <Calculator className="h-4.5 w-4.5" />
        </div>
        <div>
          <h3 className="text-sm font-bold text-stone-900 uppercase tracking-tight">Simulador de Hipoteca</h3>
          <p className="font-sans text-[11px] text-zinc-500">Calcula tu cuota mensual estimada</p>
        </div>
      </div>

      <div className="space-y-4">
        {/* Custom price modifier input */}
        <div>
          <div className="flex justify-between items-center mb-1">
            <span className="font-sans text-xs font-semibold text-stone-700">Precio del Inmueble</span>
            <span className="font-mono text-xs font-bold text-stone-900">${price.toLocaleString('es-MX')}</span>
          </div>
          <input
            id="mortgage-price-slider"
            type="range"
            min={Math.max(1000, price * 0.5)}
            max={price * 1.5}
            step={5000}
            value={price}
            onChange={(e) => setPrice(Number(e.target.value))}
            className="w-full accent-amber-600 cursor-pointer h-1 bg-zinc-200 rounded-lg appearance-none"
          />
        </div>

        {/* Down payment option */}
        <div>
          <div className="flex justify-between items-center mb-1">
            <span className="font-sans text-xs font-semibold text-stone-700">Entrada / Enganche ({downPaymentPercent}%)</span>
            <span className="font-mono text-xs font-semibold text-stone-900">${downPaymentAmount.toLocaleString('es-MX')}</span>
          </div>
          <input
            id="mortgage-downpayment-slider"
            type="range"
            min={5}
            max={80}
            step={5}
            value={downPaymentPercent}
            onChange={(e) => setDownPaymentPercent(Number(e.target.value))}
            className="w-full accent-amber-600 cursor-pointer h-1 bg-zinc-200 rounded-lg appearance-none"
          />
          <div className="flex justify-between font-mono text-[9px] text-zinc-400 mt-1">
            <span>Min 5%</span>
            <span>Préstamo: ${loanAmount.toLocaleString('es-MX')}</span>
            <span>Max 80%</span>
          </div>
        </div>

        {/* Interest Rate */}
        <div>
          <div className="flex justify-between items-center mb-1">
            <span className="font-sans text-xs font-semibold text-stone-700">Tasa de Interés Interanual (T.I.N)</span>
            <span className="font-mono text-xs font-bold text-stone-900">{interestRate.toFixed(2)} %</span>
          </div>
          <input
            id="mortgage-rate-slider"
            type="range"
            min={1.0}
            max={9.0}
            step={0.1}
            value={interestRate}
            onChange={(e) => setInterestRate(Number(e.target.value))}
            className="w-full accent-amber-600 cursor-pointer h-1 bg-zinc-200 rounded-lg appearance-none"
          />
        </div>

        {/* Term Years Selection */}
        <div>
          <span className="block font-sans text-xs font-semibold text-stone-700 mb-1.5">Plazo del Préstamo</span>
          <div className="grid grid-cols-4 gap-1.5">
            {[15, 20, 25, 30].map((years) => (
              <button
                key={years}
                id={`mortgage-btn-term-${years}`}
                type="button"
                onClick={() => setTermYears(years)}
                className={`rounded-lg py-1.5 font-mono text-xs font-semibold transition-all ${
                  termYears === years
                    ? 'bg-stone-900 text-white shadow-xs'
                    : 'bg-white border border-zinc-200 text-stone-600 hover:bg-stone-100 hover:text-stone-900'
                }`}
              >
                {years} años
              </button>
            ))}
          </div>
        </div>

        {/* Results Overview Box */}
        <div className="rounded-xl bg-white p-4.5 border border-zinc-150">
          <p className="font-mono text-[10px] uppercase tracking-wider text-zinc-400 text-center">Cuota Estimada Mensual</p>
          <p className="text-center font-sans text-2xl font-bold tracking-tight text-amber-700 mt-1">
            ${monthlyPayment.toLocaleString('es-MX', { minimumFractionDigits: 0, maximumFractionDigits: 0 })}
            <span className="text-xs text-zinc-400 font-medium ml-1">/ mes</span>
          </p>

          <div className="mt-4 border-t border-zinc-50 pt-3 space-y-2 text-xs font-mono">
            <div className="flex justify-between text-zinc-500">
              <span>Capital solicitado:</span>
              <span className="text-stone-900 font-semibold">${loanAmount.toLocaleString('es-MX')}</span>
            </div>
            <div className="flex justify-between text-zinc-500">
              <span>Total intereses:</span>
              <span className="text-stone-900 font-semibold">${Math.round(totalInterest).toLocaleString('es-MX')}</span>
            </div>
            <div className="flex justify-between text-zinc-500 border-t border-dashed border-zinc-100 pt-1.5">
              <span className="text-stone-850">Costo total de compra:</span>
              <span className="text-stone-900 font-bold">${Math.round(totalCost + downPaymentAmount).toLocaleString('es-MX')}</span>
            </div>
          </div>
        </div>

        {/* Alert advice */}
        <div className="flex gap-2 rounded-lg bg-amber-500/5 p-3 text-[10px] text-zinc-500 border border-amber-600/10">
          <Info className="h-4 w-4 text-amber-600 shrink-0" />
          <p className="font-sans leading-normal">
            Esta calculadora es una simulación orientativa de carácter informativo. No incluye seguros obligatorios, gastos notariales, impuestos de adquisición de inmuebles (I.S.A.I.) o registro de la propiedad.
          </p>
        </div>
      </div>
    </div>
  );
};

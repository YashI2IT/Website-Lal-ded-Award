import CountUpModule from 'react-countup';
const CountUp = (CountUpModule as any).default || CountUpModule;
import { useVisitorCounter } from '../../hooks/useVisitorCounter';

export default function VisitorCounter() {
  const { stats, loading, error } = useVisitorCounter();

  // For local development or error states, we display a fallback UI
  // so the design doesn't break.
  if (error) {
    return (
      <div className="flex flex-col gap-6">
        <div>
          <p className="text-[11px] text-[#FFFDF8]/70 mb-3 font-medium">Visitors Today</p>
          <div className="flex gap-2">
            <div className="w-8 h-10 bg-[#410810]/50 rounded border border-[var(--gold)]/20 flex items-center justify-center text-[#FFFDF8]/50 font-bold text-lg shadow-inner">
              -
            </div>
          </div>
        </div>
        <div>
          <p className="text-[11px] text-[#FFFDF8]/70 mb-3 font-medium">Total Visitors</p>
          <div className="flex gap-2">
             <div className="w-8 h-10 bg-[#410810]/50 rounded border border-[var(--gold)]/20 flex items-center justify-center text-[#FFFDF8]/50 font-bold text-lg shadow-inner">
              -
            </div>
          </div>
        </div>
        <p className="text-[10px] text-[var(--gold)]/60 mt-2 font-medium italic">
          Counter disabled in preview.
        </p>
      </div>
    );
  }

  // Convert number to array of digits for the box display
  const todayDigits = stats.today.toString().split('');
  const totalDigits = stats.total.toString().split('');

  return (
    <div className="flex flex-col gap-6">
      
      <div className="flex flex-row gap-8 lg:flex-col lg:gap-6">
        {/* Visitors Today */}
        <div className="flex-1">
          <p className="text-[11px] text-[#FFFDF8]/70 mb-3 font-medium">Visitors Today</p>
          <div className="flex gap-2 min-h-[40px]">
            {loading ? (
               <div className="w-8 h-10 bg-[#410810] rounded border border-[var(--gold)]/30 animate-pulse"></div>
            ) : (
              todayDigits.map((digit, idx) => (
                <div key={`today-${idx}`} className="w-8 h-10 bg-[#410810] rounded border border-[var(--gold)]/30 flex items-center justify-center text-[#FFFDF8] font-bold text-lg shadow-inner overflow-hidden">
                  <CountUp start={0} end={parseInt(digit, 10)} duration={2} useEasing={true} />
                </div>
              ))
            )}
          </div>
        </div>

        {/* Total Visitors */}
        <div className="flex-1">
          <p className="text-[11px] text-[#FFFDF8]/70 mb-3 font-medium">Total Visitors</p>
          <div className="flex gap-2 min-h-[40px]">
            {loading ? (
              <div className="w-24 h-10 bg-[#410810] rounded border border-[var(--gold)]/30 animate-pulse"></div>
            ) : (
              totalDigits.map((digit, idx) => (
                <div key={`total-${idx}`} className="w-8 h-10 bg-[#410810] rounded border border-[var(--gold)]/30 flex items-center justify-center text-[#FFFDF8] font-bold text-lg shadow-inner overflow-hidden">
                  <CountUp start={0} end={parseInt(digit, 10)} duration={2.5} useEasing={true} />
                </div>
              ))
            )}
          </div>
        </div>
      </div>

      <p className="text-[12px] text-[var(--gold)] mt-2 font-medium">
        Thank you for visiting!
      </p>

    </div>
  );
}

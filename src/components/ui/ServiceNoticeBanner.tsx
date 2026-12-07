import { AlertCircle } from 'lucide-react';

export function ServiceNoticeBanner({
  serviceName,
  detail,
}: {
  serviceName: string;
  detail: string;
}) {
  return (
    <div
      role="status"
      className="flex items-start gap-3 rounded-xl border border-[#E5E5DE] bg-[#F2ECE1]/60 px-4 py-3 text-sm text-[#1F2421] dark:border-[#28352E] dark:bg-[#2E281F]/60 dark:text-[#EDF1EE]"
    >
      <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-[#6B5335] dark:text-[#D4B78C]" strokeWidth={1.75} />
      <div>
        <p className="font-medium">
          {serviceName}: Service not configured — see setup instructions
        </p>
        <p className="mt-0.5 text-xs text-[#6B726D] dark:text-[#9BA8A0]">{detail}</p>
      </div>
    </div>
  );
}

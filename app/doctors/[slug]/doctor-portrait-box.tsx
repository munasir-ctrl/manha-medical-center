'use client';

import { useState } from 'react';
import { UserRound } from 'lucide-react';

interface DoctorPortraitBoxProps {
  name: string;
  photoSrc: string;
  clinicName: string;
  locationLabel: string;
  className?: string;
}

export function DoctorPortraitBox({
  name,
  photoSrc,
  clinicName,
  locationLabel,
  className = '',
}: DoctorPortraitBoxProps) {
  const [failed, setFailed] = useState(false);

  return (
    <div
      className={`group relative aspect-[4/5] w-full overflow-hidden rounded-2xl border border-[#dde9ef] bg-gradient-to-b from-[#eef7fa] via-[#f7fafc] to-[#e4eff5] shadow-xs ${className}`}
    >
      {photoSrc && !failed ? (
        <img
          src={photoSrc}
          alt={`${name} — ${clinicName}`}
          onError={() => setFailed(true)}
          className="h-full w-full object-cover object-top transition-transform duration-500 ease-out group-hover:scale-105"
        />
      ) : (
        <div className="flex h-full w-full flex-col items-center justify-center p-6 text-center">
          <div className="flex h-24 w-24 items-center justify-center rounded-full border border-[#2cc4d3]/40 bg-white text-[#0f366e] shadow-xs">
            <UserRound className="h-11 w-11 text-[#008ca0]" aria-hidden="true" />
          </div>
          <p className="font-display mt-4 text-xs font-bold tracking-widest text-[#0f366e] uppercase">
            {clinicName}
          </p>
          <p className="mt-1 text-xs text-[#5d738a]">{locationLabel}</p>
        </div>
      )}
    </div>
  );
}
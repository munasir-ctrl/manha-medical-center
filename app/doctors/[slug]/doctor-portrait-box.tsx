'use client';

import { useState } from 'react';
import { UserRound } from 'lucide-react';

interface DoctorPortraitBoxProps {
  name: string;
  photoSrc: string;
  clinicName: string;
  locationLabel: string;
}

export function DoctorPortraitBox({
  name,
  photoSrc,
  clinicName,
  locationLabel,
}: DoctorPortraitBoxProps) {
  const [failed, setFailed] = useState(false);

  return (
    <div className="relative aspect-[4/4.4] w-full overflow-hidden rounded-xl border border-[#0F2342]/10 bg-gradient-to-b from-[#F1F5F9] via-[#E2E8F0]/70 to-[#CBD5E1]/50 shadow-xs">
      {photoSrc && !failed ? (
        <img
          src={photoSrc}
          alt={name}
          onError={() => setFailed(true)}
          className="h-full w-full object-cover object-top"
        />
      ) : (
        <div className="flex h-full w-full flex-col items-center justify-center p-6 text-center">
          <div className="flex h-24 w-24 items-center justify-center rounded-full border border-[#B88A3D]/40 bg-white text-[#0F2342] shadow-sm">
            <UserRound className="h-12 w-12 text-[#0284C7]" aria-hidden="true" />
          </div>
          <p className="mt-4 text-xs font-bold tracking-widest text-[#0F2342] uppercase">
            {clinicName}
          </p>
          <p className="mt-1 text-xs text-[#475569]">{locationLabel}</p>
        </div>
      )}
    </div>
  );
}
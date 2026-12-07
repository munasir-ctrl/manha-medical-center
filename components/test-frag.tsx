'use client';

import { useState } from 'react';

export function TestFrag() {
  const [x, setX] = useState(false);

  return (
    <div className="min-h-[48px] w-full px-4 py-3 text-base sm:text-sm">
      test {x ? 'active' : ''}
    </div>
  );
}
import React from 'react';

interface StatusBadgeProps {
  value: string;
}

const toneFor = (value: string) => {
  if (['APPROVED', 'ACTIVE', 'DELIVERED', 'HEALTHY'].includes(value)) {
    return 'bg-emerald-100 text-black ring-emerald-300';
  }
  if (['REJECTED', 'BLOCKED', 'CANCELLED', 'UNHEALTHY'].includes(value)) {
    return 'bg-red-100 text-black ring-red-300';
  }
  if (['SHIPPED', 'CONFIRMED', 'FLOWERING', 'FRUITING'].includes(value)) {
    return 'bg-sky-100 text-black ring-sky-300';
  }
  return 'bg-amber-100 text-black ring-amber-300';
};

export const StatusBadge: React.FC<StatusBadgeProps> = ({ value }) => (
  <span className={`inline-flex rounded-full px-2.5 py-1 text-xs font-black ring-1 ${toneFor(value)}`}>
    {value.replaceAll('_', ' ')}
  </span>
);

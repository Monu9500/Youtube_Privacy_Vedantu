'use client';

import { useMemo } from 'react';
import { useLocalStorage } from './useLocalStorage';
import type { ConsentItem, ConsentStatus } from '../types/consent';

const initialConsent: ConsentItem[] = [];

export function useConsent(defaultItems: ConsentItem[]) {
  const [consentItems, setConsentItems] = useLocalStorage<ConsentItem[]>('privacy-hub-consent', defaultItems);

  const updateConsent = (id: string, status: ConsentStatus) => {
    setConsentItems((current) => current.map((item) => (item.id === id ? { ...item, status } : item)));
  };

  const enabledCount = useMemo(
    () => consentItems.filter((item) => item.status === 'enabled').length,
    [consentItems]
  );

  return { consentItems: consentItems.length ? consentItems : defaultItems, updateConsent, enabledCount };
}

'use client';

import { create } from 'zustand';

/**
 * L'administration de démonstration affiche les vrais écrans, avec les vrais
 * boutons. Mais il n'y a pas de base de données derrière : au lieu
 * d'enregistrer, chaque action appelle `refuse()` et le bandeau en bas de
 * l'écran dit pourquoi.
 */
type DemoWriteState = {
  message: string | null;
  /** `action` est l'écriture tentée : « Approuver cet avis », « Supprimer… ». */
  refuse: (action: string) => void;
  dismiss: () => void;
};

export const useDemoWrite = create<DemoWriteState>((set) => ({
  message: null,
  refuse: (action) => set({ message: action }),
  dismiss: () => set({ message: null }),
}));

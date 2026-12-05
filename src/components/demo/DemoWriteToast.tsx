'use client';

import { useEffect } from 'react';
import { m, AnimatePresence } from 'framer-motion';
import { HiOutlineX, HiOutlineDatabase } from 'react-icons/hi';
import { useDemoWrite } from '@/lib/stores/demoStore';
import { DEMO_MESSAGE } from '@/components/demo/DemoNotice';

/**
 * Le bandeau qui répond aux boutons de l'administration de démonstration.
 * Monté une fois dans la mise en page de /admin.
 */
export default function DemoWriteToast() {
  const message = useDemoWrite((s) => s.message);
  const dismiss = useDemoWrite((s) => s.dismiss);

  // Il disparaît tout seul : on ne veut pas qu'il masque la page.
  useEffect(() => {
    if (!message) return;
    const id = setTimeout(dismiss, 6000);
    return () => clearTimeout(id);
  }, [message, dismiss]);

  return (
    <AnimatePresence>
      {message && (
        <m.div
          key="demo-write"
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 16 }}
          transition={{ duration: 0.2, ease: 'easeOut' }}
          role="status"
          aria-live="polite"
          className="fixed bottom-4 left-4 right-4 z-50 mx-auto max-w-lg rounded-xl border border-encre/30 bg-encre px-4 py-3 text-papier shadow-xl sm:left-auto sm:right-6"
        >
          <div className="flex items-start gap-3">
            <HiOutlineDatabase className="mt-0.5 h-5 w-5 flex-shrink-0 text-papier/70" />
            <div className="min-w-0 flex-1">
              <p className="text-sm font-medium">{message}</p>
              <p className="mt-0.5 text-xs text-papier/70">{DEMO_MESSAGE}</p>
            </div>
            <button
              onClick={dismiss}
              aria-label="Fermer"
              className="-mr-1 rounded-lg p-1 text-papier/60 transition-colors hover:bg-papier/10 hover:text-papier"
            >
              <HiOutlineX className="h-4 w-4" />
            </button>
          </div>
        </m.div>
      )}
    </AnimatePresence>
  );
}

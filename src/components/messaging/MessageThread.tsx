'use client';

import { useEffect, useRef, useState } from 'react';
import { useDemoWrite } from '@/lib/stores/demoStore';
import type { RequestMessage } from '@/types';

type Props = {
  isAdmin?: boolean;
  initialMessages?: RequestMessage[];
};

function formatTime(date: string) {
  return new Intl.DateTimeFormat('fr-FR', {
    day: 'numeric',
    month: 'short',
    hour: '2-digit',
    minute: '2-digit',
  }).format(new Date(date));
}

/**
 * Le fil de discussion d'une demande sur mesure. Sur le vrai site il interroge
 * /api/messages toutes les cinq secondes ; ici les messages sont figés et
 * l'envoi affiche le bandeau de démonstration.
 */
export default function MessageThread({
  isAdmin = false,
  initialMessages = [],
}: Props) {
  const refuse = useDemoWrite((s) => s.refuse);
  const [input, setInput] = useState('');
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = containerRef.current;
    if (el) el.scrollTop = el.scrollHeight;
  }, []);

  const send = (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim()) return;
    refuse('Envoyer ce message');
  };

  return (
    <div className="flex flex-col">
      <div
        ref={containerRef}
        className="flex max-h-72 flex-col gap-3 overflow-y-auto px-1 py-4"
      >
        {initialMessages.length === 0 ? (
          <p className="py-6 text-center text-xs text-text-muted">
            Aucun message pour le moment. Commencez la conversation !
          </p>
        ) : (
          initialMessages.map((msg) => {
            const mine = isAdmin ? msg.isAdmin : !msg.isAdmin;
            return (
              <div
                key={msg.id}
                className={`flex ${mine ? 'justify-end' : 'justify-start'}`}
              >
                <div
                  className={`max-w-[78%] rounded-2xl px-4 py-2.5 text-sm leading-relaxed ${
                    mine
                      ? 'rounded-br-sm bg-charcoal text-white'
                      : 'rounded-bl-sm border border-border bg-linen text-charcoal'
                  }`}
                >
                  <p>{msg.content}</p>
                  <p
                    className={`mt-1 text-[10px] ${mine ? 'text-white/50' : 'text-text-muted'}`}
                  >
                    {formatTime(msg.createdAt)}
                  </p>
                </div>
              </div>
            );
          })
        )}
      </div>

      <form
        onSubmit={send}
        className="mt-3 flex gap-2 border-t border-border pt-3"
      >
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Votre message…"
          className="min-w-0 flex-1 rounded-xl border border-border px-4 py-2.5 text-sm text-charcoal placeholder-text-light focus:border-charcoal focus:outline-none"
        />
        <button
          type="submit"
          className="flex-shrink-0 rounded-xl bg-charcoal px-4 py-2.5 text-sm font-medium text-white transition-colors hover:bg-brown"
        >
          Envoyer
        </button>
      </form>
    </div>
  );
}

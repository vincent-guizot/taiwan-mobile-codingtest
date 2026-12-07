import { useEffect, useState } from 'react';
import { Minus, Plus } from 'lucide-react';
import { useNotifications } from '../hooks/useNotifications';

interface Props {
  name: string;
  quantity: number;
  max: number;
  onStep: (delta: number) => void;
  onChange: (quantity: number) => void;
}

export function QuantityControl({ name, quantity, max, onStep, onChange }: Props) {
  const [draft, setDraft] = useState(String(quantity));
  const notify = useNotifications();
  useEffect(() => setDraft(String(quantity)), [quantity]);

  function commit(value: string) {
    const next = Number(value);
    if (value.trim() && Number.isSafeInteger(next) && next >= 1 && next <= max) {
      onChange(next);
    } else {
      setDraft(String(quantity));
      notify({
        title: 'Periksa jumlah barang',
        message: `Jumlah ${name} harus antara 1 dan ${max}.`,
        variant: 'info',
      });
    }
  }

  return (
    <div className="quantity-control">
      <button onClick={() => onStep(-1)} disabled={quantity <= 1} aria-label={`Kurangi ${name}`}>
        <Minus size={12} />
      </button>
      <input
        type="number"
        min="1"
        max={max}
        step="1"
        inputMode="numeric"
        aria-label={`Jumlah ${name}`}
        value={draft}
        onChange={(event) => setDraft(event.target.value)}
        onBlur={(event) => commit(event.currentTarget.value)}
        onKeyDown={(event) => {
          if (event.key === 'Enter') event.currentTarget.blur();
          if (event.key === 'Escape') {
            event.currentTarget.value = String(quantity);
            setDraft(String(quantity));
            event.currentTarget.blur();
          }
        }}
      />
      <button
        onClick={() => onStep(1)}
        disabled={quantity >= max}
        aria-label={`Tambah jumlah ${name}`}
      >
        <Plus size={12} />
      </button>
    </div>
  );
}

interface TagProps {
  label: string;
  variant: 'accent' | 'muted';
}

const VARIANT_CLASSES: Record<TagProps['variant'], string> = {
  accent: 'text-accent border border-accent-border',
  muted: 'text-body-2 border border-border-soft',
};

export default function Tag({ label, variant }: TagProps) {
  return (
    <span className={`rounded font-mono text-[11px] px-2 py-[3px] ${VARIANT_CLASSES[variant]}`}>{label}</span>
  );
}

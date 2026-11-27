import { motion } from 'framer-motion';

interface SectionHeadingProps {
  index: string;
  label: string;
  title: string;
  subtitle?: string;
}

export function SectionHeading({ index, label, title, subtitle }: SectionHeadingProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 14 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 'some' }}
      transition={{ duration: 0.38, ease: [0.22, 1, 0.36, 1] }}
      className="mb-10 md:mb-12"
    >
      <div className="mb-3 flex items-center gap-3">
        <span className="inline-flex items-center rounded-md border border-cyan-400/30 bg-cyan-500/10 px-2.5 py-1 font-mono text-xs font-medium tracking-widest text-cyan-300 uppercase">
          {index} // {label}
        </span>
        <span className="h-px flex-1 max-w-[120px] bg-gradient-to-r from-cyan-400/50 via-blue-500/30 to-transparent" />
      </div>
      <h2 className="text-3xl font-bold tracking-tight text-slate-50 sm:text-4xl">
        {title}
      </h2>
      {subtitle && (
        <p className="mt-3 max-w-2xl text-sm leading-relaxed text-slate-400 sm:text-base">
          {subtitle}
        </p>
      )}
    </motion.div>
  );
}

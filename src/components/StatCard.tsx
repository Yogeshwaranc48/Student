import { motion } from 'motion/react';
import { LucideIcon } from 'lucide-react';
import { cn } from '../lib/utils';

interface StatCardProps {
  title: string;
  value: string | number;
  icon: LucideIcon;
  delay?: number;
}

export const StatCard = ({ title, value, icon: Icon, delay = 0 }: StatCardProps) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay, duration: 0.5, ease: 'easeOut' }}
      className="glass-card p-5 flex flex-col"
    >
      <span className="stat-label flex items-center gap-2">
        <Icon className="w-4 h-4 opacity-70" />
        {title}
      </span>
      <div className="stat-value">{value}</div>
    </motion.div>
  );
};

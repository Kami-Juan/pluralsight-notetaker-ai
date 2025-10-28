import { LoadingSpinner } from './LoadingSpinner';
import { cn } from '../../utils';
import { cva } from 'class-variance-authority';
import type { VariantProps } from 'class-variance-authority';
import type { ComponentPropsWithoutRef, ReactNode } from 'react';

interface ActionButtonProps extends ComponentPropsWithoutRef<'button'>, VariantProps<typeof actionButtonVariants> {
  isLoading?: boolean;
  icon?: ReactNode;
  loadingText?: string;
}

const actionButtonVariants = cva(
  'group relative inline-flex items-center justify-center gap-2 rounded-md px-4 py-2 text-sm font-medium text-white shadow-lg transition-all duration-200 disabled:cursor-not-allowed disabled:shadow-none',
  {
    variants: {
      variant: {
        primary:
          'bg-gradient-to-b from-blue-500 to-blue-600 hover:from-blue-400 hover:to-blue-500 hover:shadow-blue-500/50 disabled:from-slate-500 disabled:to-slate-600',
        secondary:
          'bg-gradient-to-b from-slate-600 to-slate-700 hover:from-slate-500 hover:to-slate-600 hover:shadow-slate-500/50 disabled:from-slate-500 disabled:to-slate-600',
        success:
          'bg-gradient-to-b from-green-500 to-green-600 hover:from-green-400 hover:to-green-500 hover:shadow-green-500/50 disabled:from-slate-500 disabled:to-slate-600',
        danger:
          'bg-gradient-to-b from-red-500 to-red-600 hover:from-red-400 hover:to-red-500 hover:shadow-red-500/50 disabled:from-slate-500 disabled:to-slate-600',
      },
    },
    defaultVariants: {
      variant: 'primary',
    },
  },
);

export const ActionButton = ({
  className,
  variant,
  isLoading = false,
  icon,
  loadingText,
  disabled,
  children,
  ...props
}: ActionButtonProps) => {
  const isDisabled = disabled || isLoading;

  return (
    <button disabled={isDisabled} className={cn(actionButtonVariants({ variant, className }))} {...props}>
      {isLoading ? (
        <>
          <LoadingSpinner size="sm" />
          {loadingText || children}
        </>
      ) : (
        <>
          {icon}
          {children}
        </>
      )}
    </button>
  );
};

import { ActionButton } from '../ActionButton';
import { Fragment } from 'react';
import type { ReactNode } from 'react';

interface ToolbarSectionProps {
  actions: ToolbarAction[];
}

export type ToolbarAction = {
  id: string;
  label: string;
  icon?: ReactNode;
  onClick: () => void | Promise<void>;
  disabled: boolean;
  isLoading: boolean;
  loadingText?: string;
  variant: 'primary' | 'secondary' | 'success' | 'danger';
};

export const ToolbarSection = ({ actions }: ToolbarSectionProps) => (
  <div className="flex w-full items-center justify-center gap-3 rounded-lg border border-slate-700/50 bg-gradient-to-r from-slate-900/95 to-slate-800/95 p-3 shadow-2xl backdrop-blur-md">
    {actions.map((action, idx) => (
      <Fragment key={action.id}>
        {idx > 0 && <div className="h-6 w-px bg-slate-600/50" />}
        <ActionButton
          variant={action.variant}
          onClick={action.onClick}
          disabled={action.disabled}
          isLoading={action.isLoading}
          loadingText={action.loadingText}
          icon={action.icon}>
          {action.label}
        </ActionButton>
      </Fragment>
    ))}
  </div>
);

export type DestinationKind =
  | 'discord'
  | 'webhook'
  | 'email'
  | 'console'
  | 'telegram'
  | 'slack'
  | 'unknown';

export type DestinationStatus = 'active' | 'inactive' | 'unconfigured';

export interface NotificationDestination {
  id: string;
  kind: DestinationKind;
  /** Human-readable label; absent when the destination has no name. */
  label?: string | null;
  /** Contract scopes this destination is bound to, when known. */
  contractScopes?: string[] | null;
  status: DestinationStatus;
  /** Optional supporting detail such as the endpoint host. */
  detail?: string | null;
}

export interface DestinationOverviewResponse {
  destinations: NotificationDestination[];
}

const KIND_LABELS: Record<DestinationKind, string> = {
  discord: 'Discord',
  webhook: 'Webhook',
  email: 'Email',
  console: 'Console',
  telegram: 'Telegram',
  slack: 'Slack',
  unknown: 'Other',
};

const STATUS_LABELS: Record<DestinationStatus, string> = {
  active: 'Active',
  inactive: 'Inactive',
  unconfigured: 'Not Configured',
};

export function destinationKindLabel(kind: DestinationKind): string {
  return KIND_LABELS[kind] ?? KIND_LABELS.unknown;
}

export function destinationStatusLabel(status: DestinationStatus): string {
  return STATUS_LABELS[status] ?? 'Unknown';
}

import { describe, expect, it, vi } from 'vitest'

vi.mock('@/hermes', () => ({
  getCronJobs: vi.fn(),
  listAllProfileSessions: vi.fn()
}))

vi.mock('@/lib/session-source', () => ({
  isMessagingSource: vi.fn(),
  LOCAL_SESSION_SOURCE_IDS: [],
  MESSAGING_SESSION_SOURCE_IDS: [],
  normalizeSessionSource: (source: null | string | undefined) => source ?? null
}))

vi.mock('@/store/cron', () => ({
  setCronJobs: vi.fn()
}))

vi.mock('@/store/layout', () => ({
  $pinnedSessionIds: { get: () => [] },
  $sessionsLimit: { get: () => 50 },
  bumpSessionsLimit: vi.fn(),
  SIDEBAR_SESSIONS_PAGE_SIZE: 50
}))

vi.mock('@/store/profile', () => ({
  ALL_PROFILES: '__all__',
  normalizeProfileKey: (name: null | string | undefined) => name || 'default'
}))

vi.mock('@/store/session', () => ({
  $messagingSessions: { get: () => [] },
  $selectedStoredSessionId: { get: () => null },
  $sessions: { get: () => [] },
  $workingSessionIds: { get: () => [] },
  CRON_SECTION_LIMIT: 25,
  getRecentlySettledSessionIds: () => [],
  mergeSessionPage: (_prev: unknown[], incoming: unknown[]) => incoming,
  MESSAGING_SECTION_LIMIT: 25,
  setCronSessions: vi.fn(),
  setMessagingPlatformTotals: vi.fn(),
  setMessagingSessions: vi.fn(),
  setMessagingTruncated: vi.fn(),
  setSessionProfileTotals: vi.fn(),
  setSessions: vi.fn(),
  setSessionsLoading: vi.fn(),
  setSessionsTotal: vi.fn()
}))

vi.mock('../../desktop-controller-utils', () => ({
  sameCronSignature: vi.fn(() => false)
}))

import { sidebarSessionQueryProfile } from './use-session-list-actions'

describe('sidebarSessionQueryProfile', () => {
  it('keeps all-profiles mode global', () => {
    expect(sidebarSessionQueryProfile('__all__')).toBe('all')
  })

  it('scopes auxiliary sidebar session slices to the active profile', () => {
    expect(sidebarSessionQueryProfile('default')).toBe('default')
    expect(sidebarSessionQueryProfile('Rocky')).toBe('Rocky')
  })
})

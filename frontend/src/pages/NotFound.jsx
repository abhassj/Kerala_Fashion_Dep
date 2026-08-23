import PagePlaceholder from '@/components/PagePlaceholder'

/** PRD §5.2 — catch-all 404. Branded treatment is built in Phase 2. */
export default function NotFound() {
  return (
    <PagePlaceholder
      title="Page Not Found"
      note="This page doesn't exist. The branded 404 is built in Phase 2."
    />
  )
}

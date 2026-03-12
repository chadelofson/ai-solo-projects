import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/pollyglot')({
  loader: async ({ context }) => {
    await context.queryClient.ensureQueryData(postsQueryOptions())
  }
  component: PollyglotComponent
})

export function PollyglotComponent() {

}

import { ButtonLink, PaperCard, Tag } from "@/components/kit";

export default function NotFound() {
  return (
    <div className="min-h-screen bg-sun flex items-center justify-center p-6">
      <PaperCard tint="paper" shadow="hero" padding="lg" className="max-w-md w-full text-center space-y-4">
        <Tag variant="tomato">404 / PAGE NOT FOUND</Tag>
        <h1 className="font-display text-4xl text-ink">Page Not Found</h1>
        <p className="font-sans text-[1.125rem] text-ink-2 leading-relaxed">
          That page moved or does not exist. Jump back to the event notebook below.
        </p>
        <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
          <ButtonLink href="/" variant="primary" size="md">
            Return Home
          </ButtonLink>
          <ButtonLink href="/app" variant="secondary" size="md">
            Open Command Center
          </ButtonLink>
        </div>
      </PaperCard>
    </div>
  );
}

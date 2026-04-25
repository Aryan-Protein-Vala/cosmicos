import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { FadeIn } from "@/components/fade-in"

export const metadata = {
  title: "Privacy — COSMIC OS",
  description: "How we handle your data with care and respect.",
}

export default function PrivacyPage() {
  return (
    <main className="min-h-screen bg-background">
      <Navigation />

      <section className="pt-32 pb-24 md:pt-44 md:pb-36">
        <div className="max-w-3xl mx-auto px-6 lg:px-8">
          <FadeIn>
            <span className="text-[10px] tracking-[0.35em] uppercase text-muted-foreground font-light">
              Privacy Policy
            </span>
            <h1 className="mt-4 text-3xl md:text-4xl lg:text-5xl font-extralight tracking-[-0.04em] text-foreground">
              Your data, protected.
            </h1>
          </FadeIn>

          <FadeIn delay={0.2}>
            <div className="mt-20 space-y-16 text-muted-foreground font-light leading-relaxed">
              <div>
                <h2 className="text-foreground font-normal mb-4 text-[15px]">Data Collection</h2>
                <p className="text-[15px]">
                  COSMIC OS collects only the data necessary to provide pattern analysis and predictions. We never sell
                  your personal information to third parties.
                </p>
              </div>

              <div>
                <h2 className="text-foreground font-normal mb-4 text-[15px]">Security</h2>
                <p className="text-[15px]">
                  All data is encrypted in transit and at rest using industry-standard protocols. Your patterns are your
                  own — we treat them with the respect they deserve.
                </p>
              </div>

              <div>
                <h2 className="text-foreground font-normal mb-4 text-[15px]">Your Rights</h2>
                <p className="text-[15px]">
                  You have the right to access, export, or delete your data at any time. Your life's patterns belong to
                  you.
                </p>
              </div>

              <div>
                <h2 className="text-foreground font-normal mb-4 text-[15px]">Contact</h2>
                <p className="text-[15px]">
                  Questions about privacy? Reach out to our team. We believe in transparency as much as we believe in
                  patterns.
                </p>
              </div>
            </div>
          </FadeIn>
        </div>
      </section>

      <Footer />
    </main>
  )
}

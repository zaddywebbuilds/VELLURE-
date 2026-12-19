import { siteConfig } from "@/lib/siteConfig";

export default function IngredientsPanel() {
  const { ingredients, dosageText } = siteConfig.compliance;
  if (!ingredients && !dosageText) return null;

  return (
    <section className="relative py-6 md:py-8 bg-cream-ivory overflow-hidden">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white rounded-3xl border border-electric-pink/10 shadow-sm p-6 sm:p-8 space-y-4">
          <h2 className="font-display text-2xl font-bold text-deep-plum">
            What is in it and how to take it
          </h2>
          {ingredients && (
            <div>
              <h3 className="text-sm font-semibold text-deep-plum uppercase tracking-wider mb-2">
                Ingredients
              </h3>
              <p className="text-vellure-text-secondary leading-relaxed text-sm">
                {ingredients}
              </p>
            </div>
          )}
          {dosageText && (
            <div>
              <h3 className="text-sm font-semibold text-deep-plum uppercase tracking-wider mb-2">
                Directions and dosage
              </h3>
              <p className="text-vellure-text-secondary leading-relaxed text-sm">
                {dosageText}
              </p>
            </div>
          )}
          <p className="text-xs text-vellure-text-secondary/70 border-t border-electric-pink/10 pt-4">
            This information is provided by the manufacturer. It is not medical
            advice. Speak to a pharmacist or doctor before use if you are
            pregnant, breastfeeding, taking medication or managing a health
            condition.
          </p>
        </div>
      </div>
    </section>
  );
}

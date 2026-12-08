import FadeIn from "../FadeIn";
import SectionHeader from "../common/SectionHeader";
import FAQAccordion from "../FAQAccordion";

export default function FAQSection() {
  return (
    <section className="py-24 bg-[#000000]">
      <div className="max-w-3xl mx-auto px-4 sm:px-6">
        <FadeIn>
          <SectionHeader
            badge="Got Questions?"
            title="Frequently Asked Questions"
            className="mb-14"
          />
          <FAQAccordion />
        </FadeIn>
      </div>
    </section>
  );
}

import Section from "./Section";
import MaxWidth from "./MaxWidth";
import SplitLayout from "./SplitLayout";
export default function HeroLayout({ ariaLabel, background, left, right, extras, className = "" }) {
  return (
    <Section ariaLabel={ariaLabel} className={`dark flex min-h-screen items-center px-6 py-20 lg:px-12 ${className}`}>
      {background}
      <MaxWidth className="relative z-10">
        <SplitLayout>{left}<div className="hidden lg:block">{right}</div></SplitLayout>
      </MaxWidth>
      {extras}
    </Section>
  );
}
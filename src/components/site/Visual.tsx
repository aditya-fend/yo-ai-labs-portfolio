import { SectionHeader } from "@/components/ui/SectionHeader";
import { SpecStudy } from "./SpecStudy";

export function Visual() {
  return (
    <section id="spec" className="section">
      <div className="wrap">
        <SectionHeader
          index="07"
          label="Spec → implementation"
          title={
            <>
              Read the spec.
              <br />
              Then match it{" "}
              <span className="serif text-signal">exactly.</span>
            </>
          }
          note="One compact example of the loop I run on real work: define the target, build to it, then prove the result against objective criteria."
          mark="spec"
        />

        <div className="mt-10 border-t border-line pt-6">
          <SpecStudy />
        </div>
      </div>
    </section>
  );
}

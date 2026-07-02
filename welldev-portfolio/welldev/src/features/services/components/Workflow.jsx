import Dot from "@/components/primitives/Dot";
import BlurCircle from "@/components/primitives/BlurCircle";
import WorkflowStep from "./WorkflowStep";
import { services } from "../config/services-data";
export default function Workflow() {
  const { steps } = services;
  return (
    <div className="relative">
      <BlurCircle className="left-1/2 top-1/2 h-[32rem] w-[32rem] -translate-x-1/2 -translate-y-1/2 blur-3xl" color="primary" opacity={0.06} />
      <div className="flex flex-col gap-5 sm:hidden">
        {steps.map((step, i) => (
          <div key={step.number} className="flex gap-4">
            <div className="flex flex-col items-center">
              <Dot pulse />
              {i < steps.length - 1 && <span className="mt-1 w-px flex-1 bg-border" />}
            </div>
            <div className="flex-1"><WorkflowStep step={step} index={i} /></div>
          </div>
        ))}
      </div>
      <div className="relative hidden sm:block">
        <div className="pointer-events-none absolute inset-x-[8%] top-0 h-px bg-gradient-to-r from-transparent via-border to-transparent hidden lg:block" />
        <div className="grid grid-cols-2 gap-5 lg:grid-cols-5 lg:gap-6">
          {steps.map((step, i) => (
            <div key={step.number} className="relative">
              <span className="absolute left-1/2 top-0 z-20 -translate-x-1/2 -translate-y-1/2 hidden lg:block"><Dot pulse /></span>
              <WorkflowStep step={step} index={i} />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
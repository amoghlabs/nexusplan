import React from "react";
import { Doodle, DoodleName } from "./Doodle";

export type HandRuleVariant = "ink" | "dashed" | "white";

const RULE_NAME: Record<HandRuleVariant, DoodleName> = {
  ink: "ln_ink_760",
  dashed: "ln_ink_dash_420",
  white: "ln_white_420",
};

export interface HandRuleProps {
  variant?: HandRuleVariant;
  className?: string;
}

export function HandRule({ variant = "ink", className = "" }: HandRuleProps) {
  return (
    <div role="separator" aria-hidden="true" className={`w-full overflow-hidden my-3 ${className}`}>
      <Doodle name={RULE_NAME[variant]} className="w-full h-2.5 object-fill" />
    </div>
  );
}

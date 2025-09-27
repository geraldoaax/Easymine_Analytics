import { TWeightingManagerValidity } from "./services/types"

type TWeightingManagerValidityValue = TWeightingManagerValidity | null | undefined;

export type TWeightingManagerValidityProps = {
  value: TWeightingManagerValidityValue;
  onChange: (value: TWeightingManagerValidityValue) => void;
  disabled: boolean;
  allowSelectAll: boolean;
}
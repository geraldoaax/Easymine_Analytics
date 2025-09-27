import { ReactNode } from 'react';
import { SelectProps } from 'antd/lib/select';


export type SelectBaseProps<TValue extends number | string | ReactNode, TQuery> = SelectProps<TValue> & {
  allowSelectAll?: boolean;
  list: () => Promise<TQuery[]>
  extractValue: (item: TQuery) => TValue;
  extractLabel: (item: TQuery) => string;
  extractKey: (item: TQuery) => string;
  customFilter?: (data: TQuery[]) => TQuery[];
  defaultAllValue: TValue;
}
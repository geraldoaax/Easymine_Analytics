import type React from 'react';
import { Form } from 'antd';
import { GetRef } from '@/types/antd/utils/types';
import { TableProps } from 'antd/lib/table/Table'
import type { InputRef } from 'antd';

type TFormInstance<T> = GetRef<typeof Form<T>>;

export type TEditableContextType = TFormInstance<any> | null;

type TItem = Record<string, any>;

type TEditableRowProps = {
  index: number;
}

type TEditableCellProps = {
  title: React.ReactNode;
  editable: boolean;
  dataIndex: keyof TItem;
  record: TItem;
  handleSave: (record: TItem) => void;
}

export type TEditableTableProps = TableProps<TItem> & {
  onChangeDataSource?: (dataSource: TItem[]) => void;
  onHasChanges?: (hasChanges: boolean) => void;
}

export type TEditableTable = React.FC<TEditableTableProps>

export type TEditableRow = React.FC<TEditableRowProps>

export type TEditableCell = React.FC<React.PropsWithChildren<TEditableCellProps>>

export type TInputRef = InputRef;
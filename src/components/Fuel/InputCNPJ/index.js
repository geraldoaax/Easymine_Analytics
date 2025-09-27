import React, { memo, useState } from 'react'
import { formatMessage } from 'umi';
import { Input } from 'antd';

function InputCNPJ({ onChange, value }) {
    const [cnpj, setCNPJ] = useState(value)

    const formatCNPJ = (text) => {
        const onlyNums = text.replace(/[^\d]/g, '');

        if (onlyNums.length <= 2) {
            return onlyNums;
        } else if (onlyNums.length <= 5) {
            return `${onlyNums.slice(0, 2)}.${onlyNums.slice(2)}`;
        } else if (onlyNums.length <= 8) {
            return `${onlyNums.slice(0, 2)}.${onlyNums.slice(2, 5)}.${onlyNums.slice(5)}`;
        } else if (onlyNums.length <= 12) {
            return `${onlyNums.slice(0, 2)}.${onlyNums.slice(2, 5)}.${onlyNums.slice(5, 8)}/${onlyNums.slice(8)}`;
        } else {
            return `${onlyNums.slice(0, 2)}.${onlyNums.slice(2, 5)}.${onlyNums.slice(5, 8)}/${onlyNums.slice(8, 12)}-${onlyNums.slice(12)}`;
        }
    };

    const handleInputChange = (e) => {
        const inputValue = e.target.value;
        const formattedValue = formatCNPJ(inputValue);
        setCNPJ(formattedValue);
        if (onChange) {
            onChange(formattedValue);
        }
    };

    return (
        <Input
            value={cnpj}
            placeholder={formatMessage({ id: 'supplier.input.cnpj.placeholder' })}
            onChange={handleInputChange}
            maxLength={18}
        />
    );
};

export default memo(InputCNPJ)

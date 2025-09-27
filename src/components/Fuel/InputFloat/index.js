import React, { memo, useState } from 'react'
import { Input } from 'antd';

function InputFloat({ onChange, value, placeholder, disabled = false }) {
    const [valueFloat, setValueFloat] = useState(value)

    const formatFloat = (text) => {
        let value = text.replace(/[^0-9.]/g, '');
        if (value === '0') return value;
        if (value === '.') return '0.'
        if (value === '0.') return value;
        while (
            value.length > 1
            && value.charAt(0) === '0'
            && (
                value.charAt(1) === '0'
                || value.charAt(1) !== '.'
            )
        ) { value = value.substring(1) };

        const hasPoint = value.indexOf('.') > -1;
        while (
            value.length > 2
            && hasPoint
            && value.charAt(value.length - 1) === '0'
            && value.charAt(value.length - 2) === '0'
        ) { value = value.slice(0, -1) };

        const points = value.split('.').length - 1;
        if (points > 1) {
            const firstIndex = value.indexOf('.');
            const secondIndex = value.indexOf('.', firstIndex + 1);
            value = value.slice(0, secondIndex) + value.slice(secondIndex + 1);;
        }

        return value;
    };

    const handleInputChange = (e) => {
        const inputValue = e.target.value;
        const formattedValue = formatFloat(inputValue);
        setValueFloat(formattedValue);
        if (onChange) {
            onChange(formattedValue);
        }
    };

    function handleBlur() {
        if (valueFloat) {
            const hasPoint = valueFloat.indexOf('.') > -1;
            const removeZero = hasPoint && valueFloat.endsWith('0')
                ? valueFloat.slice(0, -1)
                : valueFloat;
            const removePoint = removeZero.endsWith('.')
                ? removeZero.slice(0, -1)
                : removeZero;
            setValueFloat(removePoint);
            if (onChange) {
                onChange(removePoint);
            }
        }
    }

    return (
        <Input
            disabled={disabled}
            onBlur={handleBlur}
            value={valueFloat}
            placeholder={placeholder}
            onChange={handleInputChange}
            maxLength={18}
        />
    );
};

export default memo(InputFloat)

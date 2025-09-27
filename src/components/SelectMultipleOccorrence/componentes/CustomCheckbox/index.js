import React, { useEffect, useState } from "react";
import { Checkbox } from "antd";

const CustomCheckbox = ({ label, disabled = false, isChecked = false, onChange }) => {
    const [checked, setChecked] = useState(true);

    const onChangeInt = (e) => {
        setChecked(e.target.checked);
        onChange(e.target.checked);
    };

    useEffect(() => {
        setChecked(isChecked);
    }, [isChecked]);

    return (
        <>
            <p
                style={{
                    marginBottom: "5px",
                    marginTop: "5px",
                }}
            >
                <Checkbox checked={checked} disabled={disabled} onChange={onChangeInt}>
                    {label}
                </Checkbox>
            </p>
        </>
    );
};
export default CustomCheckbox;

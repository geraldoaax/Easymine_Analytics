import React from "react";
import styles from './index.less'

const ExplainError = ({ message }) => {

    return (
        <>
            <div className={styles.explainError} data-test-id="explain-error">
                {
                    message ?
                        <div>
                            <span data-test-id="explain-error-message" className={styles.errorMessage}>{message}</span>
                        </div>
                        : <></>
                }
                <div style={{ width: '0px', height: '24px' }} />
            </div>
        </>
    );
};

export default ExplainError;

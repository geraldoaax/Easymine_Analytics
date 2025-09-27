// #region import do react, antd, dva e umi
import React, { useState, memo, useEffect, useMemo, useRef } from 'react'
import { formatMessage } from 'umi'
import { Modal, Button, Spin, Tooltip, Input } from 'antd'
import { fetch } from './services/api'
import CustomCheckbox from './componentes/CustomCheckbox'
import ExplainError from './componentes/ExplainError'
import styles from './index.less'
import { TOccurrence } from '@/types/Occurrence'
import { TUseState } from '@/types/index'

export const SelectMultipleOccorrence = ({
    onChange,
    value,
    disabled,
    equipmentTypeId = 1,
}) => {
    const [visibleModal, setVisibleModal] = useState(false)
    const [loading, setLoading] = useState(false)

    /**
    //  * @type {TUseState<TOccurrence[]>}    
     */
    const [data, setData] = useState([])
    const [filteredData, setFilteredData] = useState([])
    const [searchWord, setSearchWord] = useState('')

    /**
     * @type {TUseState<number[]>}
     */
    const [selected, setSelected] = useState([])

    const isAllSelected = useMemo(() => {

        if (selected.length !== data.length || data.length === 0) return false
        const all = data.map(({ OcorrenciaID }) => OcorrenciaID)
        return _.isEqual(selected, all)
    }, [selected, data])

    const initialSelected = useRef([])

    async function loadData() {
        setData([])
        setLoading(true)
        try {
            let result = await fetch()

            if (Array.isArray(result) && result.length > 0) {
                const resultFilters = result
                    .filter(item => item.Ativo === true)
                    .sort((a, b) => a.OcorrenciaTipoDescricao.localeCompare(b.OcorrenciaTipoDescricao))
                setData(resultFilters)

            }
        } catch (error) {
            console.error('error', error)
        }

        finally {
            setLoading(false)
        }
    }



    useEffect(() => {
        const resultFilters = data
            .filter(item => item.EquipamentoTipoID === equipmentTypeId)
        setFilteredData(resultFilters)
    }, [data, equipmentTypeId])

    function filterData(text) {
        const newData = data
            .filter(({ EquipamentoTipoID }) => EquipamentoTipoID === equipmentTypeId)
            .filter(({ OcorrenciaTipoDescricao }) =>
                OcorrenciaTipoDescricao
                    .toLowerCase()
                    .trim()
                    .includes(
                        text
                            .toLowerCase()
                            .trim()
                            .replace(/\s{2,}/g, ' ')
                    )
            )
        console.log('newData', newData)
        setFilteredData(newData)
    }

    function clearFilter() {
        setSearchWord('')
        filterData('')
    }

    async function handleOk() {

        setVisibleModal(false)
        onChange && onChange(selected.join(','))
        clearFilter()
    }
    function handleCancel() {
        setVisibleModal(false)
        setSelected(initialSelected.current)
        clearFilter()
    }

    function selectAll() {
        const all = data.map(({ OcorrenciaID }) => OcorrenciaID)
        setSelected(all)
    }

    function unSelectAll() {
        setSelected([])
    }

    function toggleSelectAll() {
        if (isAllSelected) {
            unSelectAll()
            return
        }
        selectAll()
    }



    function handleCheck(isChecked, OcorrenciaID) {

        const isSelected = selected.find((id) => id === OcorrenciaID)

        if (isChecked && !isSelected) {
            setSelected((prev) => [...prev, OcorrenciaID])
            return
        }

        if (!isChecked && isSelected) {
            setSelected((prev) => prev.filter((id) => id !== OcorrenciaID))
            return
        }
    }



    useEffect(() => {
        loadData().catch((error) => {
            console.error('SelectMultipleOccorrence.loadData.error', error)
        })
    }, [])

    useEffect(() => {
        if (typeof value === 'string') {
            const valueSplit = value.split(',')
                .filter(v => v.trim() !== '')
                .map(Number).filter(v => !isNaN(v))
            if (Array.isArray(valueSplit) && valueSplit.every(element => typeof element === 'number')) {
                initialSelected.current = valueSplit
                setSelected(valueSplit)
            }
        } else {
            setSelected([])
            initialSelected.current = []
        }

    }, [value])

    return (
        <>
            <Tooltip
                placement="bottom"
                title={
                    isAllSelected
                        ? formatMessage({ id: 'expressions.all' })
                        : selected.map(id => {
                            const item = data.find((occurrence) => occurrence.OcorrenciaID === id);
                            return item?.OcorrenciaTipoDescricao || '---'
                        }).join(', ')
                }
            >
                <Button className={styles.button} onClick={() => setVisibleModal(true)} disabled={loading || disabled} >
                    {isAllSelected
                        ? formatMessage({ id: 'expressions.all' })
                        : `(${selected.length}) ${formatMessage({ id: `expressions.selected.item${selected.length > 1 ? 's' : ''}` })}`
                    }
                    {loading ? <Spin /> : ''}
                </Button>
            </Tooltip>

            <Modal
                title={formatMessage({ id: 'occurrence.title' })}
                data-test-id="ModalSelectMultipleOccurrence"
                open={visibleModal}
                onOk={handleOk}
                onCancel={handleCancel}
                cancelButtonProps={{ hidden: true }}
            >
                <div className={styles.areaAllAndFind} >
                    {
                        <>
                            <CustomCheckbox
                                label={<span className={styles.labelSelectAll}>{formatMessage({ id: 'expressions.select.all' })}</span>}
                                isChecked={isAllSelected}
                                onChange={() => toggleSelectAll()}
                            />
                            <Input
                                value={searchWord}
                                className={styles.input}
                                placeholder={formatMessage({ id: 'expressions.search' })}
                                allowClear
                                onChange={(e) => {
                                    setSearchWord(e.target.value)
                                    filterData(e.target.value)
                                }}
                            />
                        </>
                    }
                </div>
                {console.log('filteredData', filteredData)}
                <div className={styles.areaCheckbox}>
                    {
                        filteredData.map((({ OcorrenciaTipoDescricao: label, OcorrenciaID: ID }) => {
                            return <>
                                <CustomCheckbox
                                    label={`${label}`}
                                    isChecked={selected.find(id => id === ID)}
                                    onChange={(isChecked) =>
                                        handleCheck(isChecked, ID)
                                    }
                                />
                            </>
                        }))
                    }
                </div>
            </Modal>
        </>
    )
}



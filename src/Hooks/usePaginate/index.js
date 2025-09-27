import { useCallback, useEffect, useMemo, useState } from "react"


/**
 * @template T
 * 
 * @typedef {object} PaginateHook
 * @property {Array<T>} data
 * @property {number} currentPage
 * @property {number} totalPages
 * @property {() => void} nextPage
 * @property {() => void} prevPage
 *  
 * 
 * @param {Array<T>} fullData
 * @param {object} options
 * @param {number} options.pageIntial
 * @param {number} options.perPage
 * @returns {PaginateHook<T>}
 */
export const usePaginate = (fullData, {
  pageIntial = 1,
  perPage = 10,
}) => {
  const [currentPage, setCurrentPage] = useState(pageIntial)

  const data = useMemo(() => {

    if (currentPage === 0) return []
    if (!Array.isArray(fullData)) return []

    const start = (currentPage - 1) * perPage
    const end = start + perPage

    return fullData.slice(start, end)

  }, [currentPage, fullData, perPage])

  const totalPages = useMemo(() => {
    return Math.ceil(fullData.length / perPage)
  }, [fullData, perPage])


  const nextPage = useCallback(() => {
    setCurrentPage((prev) => Math.min((prev + 1), totalPages))
  }, [totalPages])

  const prevPage = useCallback(() => {
    setCurrentPage((prev) => Math.max((prev - 1), 1))
  }, [])

  const resetPage = useCallback(() => {
    setCurrentPage(1)
  }, [])


  useEffect(() => {
    if (currentPage > totalPages) {
      setCurrentPage(totalPages)
    }

    if (currentPage < 1 && totalPages > 0) {
      setCurrentPage(1)
    }

  }, [currentPage, totalPages])


  return {
    data,
    currentPage,
    totalPages,
    nextPage,
    prevPage,
    resetPage
  }
}

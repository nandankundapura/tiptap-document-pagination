export function calculatePagination(
  container: HTMLElement,
  config: {
    pageHeight: number
    marginTop: number
    marginBottom: number
  }
) {
  const printableHeight =
    config.pageHeight - config.marginTop - config.marginBottom

  const contentHeight = container.scrollHeight
  const pageCount = Math.max(
    1,
    Math.ceil(contentHeight / printableHeight)
  )

  return { pageCount }
}

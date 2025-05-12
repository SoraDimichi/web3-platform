export const errorHandler = (e: unknown) => {
  console.error(e)
  const message =
    e instanceof Error
      ? e.message.length < 40
        ? e.message
        : e.name
      : String(e)
  return message
}

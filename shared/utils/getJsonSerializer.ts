export const getJsonSerializer = <T = object>() => ({
  read: (rawData: string | undefined) => JSON.parse(rawData || '{}') as T,
  write: (data: T) => JSON.stringify(data),
})

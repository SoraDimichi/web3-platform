type CoingeckoImage = { image: { small: string; large: string; thumb: string } }

const getCoingeckoImage = async (a: string): Promise<CoingeckoImage> => {
  return fetch(`https://api.coingecko.com/api/v3/coins/ethereum/contract/${a}`)
    .then((res) => res.json())
    .catch(() => ({
      image: { small: undefined, large: undefined, thumb: undefined },
    }))
}

export default getCoingeckoImage

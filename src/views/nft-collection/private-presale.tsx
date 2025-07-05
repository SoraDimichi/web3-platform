import Sale from "@/components/modules/nft/sale";

const WHITELISTED_MOCK = true;
const PrivatePresale = () => (
  <Sale distribution="whiteListSale" whitelisted={WHITELISTED_MOCK} />
);

export default PrivatePresale;

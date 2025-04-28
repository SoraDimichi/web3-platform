import { FeatureCard } from "./feature-card.tsx"

export const SendErc20 = () => {
  return (
    <FeatureCard
      title="Send ERC-20"
      description={
        <>
          Send ERC-20 tokens quickly and without fees!
          <br />
          <br />
          Our product allows you to transfer any amount of tokens directly,
          without intermediaries or extra costs. Simply select the recipient,
          specify the amount, and your transaction is instantly completed.
          Convenient and secure asset management without limitations!
        </>
      }
      imageSrc="/paymentform.jpg"
      imagePosition="right"
      backgroundClassName="bg-gradient-to-b from-[#212121] to-[#141414]"
    />
  )
}

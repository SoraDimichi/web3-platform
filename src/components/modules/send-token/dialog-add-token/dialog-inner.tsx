import {
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import Amount from "./amount"
import Warning from "./alert"
import Inputs from "./inputs"
import { Next } from "./Buttons"
import type { Address } from "viem"
import {
  useBalanceOf,
  useDecimals,
  useGetCoingeckoImage,
  useName,
  useSymbol,
} from "@/hooks/use-add-token-form/add-token-hooks"
import type { Token, Tokens } from "@/types/token"
import { CircleCheckBig } from "lucide-react"
import { type ReactNode, useState } from "react"
import { Skeleton } from "@/components/ui/skeleton"

function Header({ children }: { children: string }) {
  return (
    <DialogHeader className="mb-6">
      <DialogTitle>{children}</DialogTitle>
    </DialogHeader>
  )
}

type Stage0Props = {
  address: Address
  setAddress: (address: Address) => void
  onClick: () => void
}
function Stage0({ address, setAddress, onClick }: Stage0Props) {
  return (
    <>
      <Header>Add a custom token</Header>
      <div className="flex flex-col gap-4">
        <Warning />
        <Inputs address={address} setAddress={setAddress} />
      </div>
      <DialogFooter className="flex gap-4 self-end">
        <Next onClick={onClick}>Next</Next>
      </DialogFooter>
    </>
  )
}

type Stage1Props = {
  address: Address
  children: ReactNode
  onClick: () => void
}
function Stage1(p: Stage1Props) {
  const { address, children, onClick } = p

  return (
    <>
      <Header>Add a custom token</Header>
      <div className="flex flex-col gap-4">
        <Warning />
        <Inputs address={address} />
      </div>
      <DialogFooter className="flex gap-4 self-end">
        {children}
        <Next onClick={onClick}>Next</Next>
      </DialogFooter>
    </>
  )
}

type Stage2Props = {
  address: Address
  children: ReactNode
  onClick: (token: Token) => void
}
const Stage2 = ({ children, onClick, address }: Stage2Props) => {
  const {
    data: name,
    isLoading: isLoadingName,
    isError: isNameError,
    error: nameError,
  } = useName(address, true)
  const {
    data: symbol,
    isLoading: isLoadingSymbol,
    isError: isSymbolError,
    error: symbolError,
  } = useSymbol(address, true)
  const {
    data: image,
    isLoading: isLoadingImage,
    isError: isImageError,
    error: imageError,
  } = useGetCoingeckoImage(address, true)
  const {
    data: decimals,
    isLoading: isLoadingDecimals,
    isError: isDecimalsError,
    error: decimalsError,
  } = useDecimals(address, true)
  const {
    data: balanceOf,
    isLoading: isLoadingBalaceOf,
    isError: isBalanceOfError,
    error: balanceOfError,
  } = useBalanceOf(address, true)

  const isLoading = [
    isLoadingName,
    isLoadingSymbol,
    isLoadingImage,
    isLoadingDecimals,
    isLoadingBalaceOf,
  ].some(Boolean)
  const isError = [
    isNameError,
    isBalanceOfError,
    isSymbolError,
    isImageError,
    isDecimalsError,
  ].some(Boolean)
  const errorMessage =
    [nameError, balanceOfError, symbolError, imageError, decimalsError].find(
      Boolean,
    )?.message ?? "Failed to fetch token data"

  const handleClick = () => {
    if (!isLoading && !isError && name && symbol && image && decimals)
      onClick({ name, symbol, image, decimals, address })
  }

  return (
    <>
      <Header>Add a custom token</Header>
      <div className="flex flex-col gap-4">
        <Warning />
        {isLoading ? (
          <Skeleton className="h-32 w-100" />
        ) : name && symbol && image && decimals && balanceOf ? (
          <Amount
            address={address}
            name={name}
            symbol={symbol}
            image={image}
            decimals={decimals}
            balanceOf={balanceOf}
          />
        ) : (
          <div className="rounded border border-red-200 bg-red-50 p-2 text-red-500">
            {errorMessage}
          </div>
        )}
        )
      </div>
      <DialogFooter className="flex gap-4 self-end">
        {children}
        <Next onClick={handleClick}>Next</Next>
      </DialogFooter>
    </>
  )
}

type FinalScreenP = {
  onClick: () => void
  name: string
}

function FinalScreen(p: FinalScreenP) {
  const { name, onClick } = p

  return (
    <>
      <Header>Successful import</Header>
      <div className="flex flex-col gap-4">
        <div className="flex h-full flex-col items-center justify-center gap-6">
          <CircleCheckBig className="size-22" />
          <p>
            <span className="uppercase">{name}</span> token has been added
          </p>
        </div>
      </div>
      <DialogFooter className="flex gap-4 self-end">
        <Next onClick={onClick}>Okey</Next>
      </DialogFooter>
    </>
  )
}

type FormResolverP = {
  children: ReactNode
  tokens: Tokens
  activate: (token: Token) => void
  add: (token: Token) => void
  close: () => void
  stage: number
  setStage: (s: number) => void
}

function FormResolver(p: FormResolverP) {
  const { children, tokens, activate, add, close, stage, setStage } = p
  const [address, setAddress] = useState<Address>("" as Address)

  const stage0 = () => {
    const prev = tokens.get(address)
    if (prev) {
      activate({ address, ...prev })
      return setStage(3)
    }

    return setStage(1)
  }

  const stage1 = () => setStage(2)
  const stage2 = (token: Token) => {
    activate(token)
    add(token)
    setStage(3)
  }

  switch (stage) {
    case 0:
      return (
        <Stage0 address={address} setAddress={setAddress} onClick={stage0} />
      )
    case 1:
      return (
        <Stage1 address={address} onClick={stage1}>
          {children}
        </Stage1>
      )
    case 2:
      return (
        <Stage2 address={address} onClick={stage2}>
          {children}
        </Stage2>
      )
    case 3:
      return (
        <FinalScreen
          name={tokens.get(address)?.name ?? "error"}
          onClick={close}
        />
      )
  }
}

function DialogInner(p: FormResolverP) {
  const { activate, tokens, add, close, children, stage, setStage } = p

  return (
    <DialogContent className="size-[540px] p-8">
      <div className="grid grid-rows-[auto_1fr_auto_auto]">
        <FormResolver
          activate={activate}
          tokens={tokens}
          add={add}
          close={close}
          stage={stage}
          setStage={setStage}
        >
          {children}
        </FormResolver>
      </div>
    </DialogContent>
  )
}

export default DialogInner

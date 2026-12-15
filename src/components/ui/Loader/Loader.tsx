import { LoaderWrapper, LoaderDot, LoaderText } from "./Loader.styles";
import { ILoaderProps } from "./Loader.types";

export const Loader = ({ text = "Loading..." }: ILoaderProps) => {
  return (
    <LoaderWrapper>
      <LoaderDot $delay={0} />
      <LoaderDot $delay={0.2} />
      <LoaderDot $delay={0.4} />
      {text && <LoaderText>{text}</LoaderText>}
    </LoaderWrapper>
  );
};

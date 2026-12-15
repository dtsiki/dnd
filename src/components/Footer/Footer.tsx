import { GithubOutlined } from "@ant-design/icons";
import { FooterLink, FooterWrapper, FooterText } from "./Footer.styles";

export const Footer = () => {
  return (
    <FooterWrapper>
      <FooterText>made with yay</FooterText>
      <FooterLink
        href="https://github.com/dtsiki"
        target="_blank"
        rel="noopener noreferrer"
      >
        <GithubOutlined />
        <span>dtsiki</span>
      </FooterLink>
    </FooterWrapper>
  );
};

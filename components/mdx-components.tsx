import type { AnchorHTMLAttributes, ImgHTMLAttributes } from "react";

import { AdSlot } from "./AdSlot";
import { AuthorBox } from "./AuthorBox";
import { Disclaimer } from "./Disclaimer";
import { FAQ } from "./FAQ";
import { InfoBox } from "./InfoBox";
import { References } from "./References";
import { RelatedPosts } from "./RelatedPosts";
import { TableOfContents } from "./TableOfContents";
import { WarningBox } from "./WarningBox";

function MdxLink(props: AnchorHTMLAttributes<HTMLAnchorElement>) {
  const href = props.href || "";
  const isExternal = /^https?:\/\//i.test(href);

  return (
    <a
      {...props}
      rel={isExternal ? "noreferrer" : props.rel}
      target={isExternal ? "_blank" : props.target}
    />
  );
}

function MdxImage(props: ImgHTMLAttributes<HTMLImageElement>) {
  return <img {...props} alt={props.alt || ""} loading={props.loading || "lazy"} />;
}

export const mdxComponents = {
  a: MdxLink,
  img: MdxImage,
  AdSlot,
  AuthorBox,
  Disclaimer,
  FAQ,
  InfoBox,
  References,
  RelatedPosts,
  TableOfContents,
  WarningBox
};

import { Fragment } from "react";
import { Link } from "react-router-dom";

const LINK_PATTERN = /\[([^\]]+)\]\(([^)]+)\)/g;

// Renders text with [label](/path) markers as internal links.
const RichText = ({ text }: { text: string }) => {
  const parts: React.ReactNode[] = [];
  let last = 0;
  for (const match of text.matchAll(LINK_PATTERN)) {
    const [whole, label, href] = match;
    const index = match.index ?? 0;
    if (index > last) parts.push(text.slice(last, index));
    const className = "text-primary font-medium underline underline-offset-2 hover:text-primary/80";
    parts.push(
      href.includes("#") ? (
        <a key={index} href={href} className={className}>{label}</a>
      ) : (
        <Link key={index} to={href} className={className}>{label}</Link>
      ),
    );
    last = index + whole.length;
  }
  if (last < text.length) parts.push(text.slice(last));
  return <Fragment>{parts}</Fragment>;
};

export default RichText;

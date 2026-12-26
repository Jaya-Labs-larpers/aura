/**
 * Renders copy for a top-down length hierarchy: `\n` forces a break at every
 * width, `{mobile}` / `{desktop}` force one only below / from the `md` breakpoint.
 */
export function withBreaks(text: string) {
  return text.split(/(\n|\{mobile\}|\{desktop\})/).map((token, i) => {
    if (token === "\n") return <br key={i} />;
    if (token === "{mobile}") return <br key={i} className="md:hidden" />;
    if (token === "{desktop}") return <br key={i} className="hidden md:inline" />;
    return token;
  });
}

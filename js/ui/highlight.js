export const escapeHtml = (s) =>
  String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

const TOKEN =
  /(\/\/[^\n]*)|(`(?:[^`\\]|\\.)*`|"(?:[^"\\\n]|\\.)*"|'(?:[^'\\\n]|\\.)*')|\b(import|export|from|const|let|var|function|class|extends|return|if|else|for|of|in|new|throw|try|catch|static|get|set|this|super|null|true|false|undefined|instanceof|typeof|break|continue|while|switch|case|default)\b|\b(\d+(?:\.\d+)?)\b/g;

// Tiny syntax highlighter: comments, strings, keywords and numbers.
export function highlight(source) {
  let out = "";
  let last = 0;
  let m;
  TOKEN.lastIndex = 0;
  while ((m = TOKEN.exec(source))) {
    out += escapeHtml(source.slice(last, m.index));
    const css = m[1] ? "c" : m[2] ? "s" : m[3] ? "k" : "n";
    out += `<span class="${css}">${escapeHtml(m[0])}</span>`;
    last = TOKEN.lastIndex;
  }
  return out + escapeHtml(source.slice(last));
}

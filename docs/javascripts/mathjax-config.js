window.MathJax = {
  loader: {
    // 显式预加载 boldsymbol 扩展（\boldsymbol 不在基础包里）：
    // 默认靠 autoload 在排版时按需异步加载，配合 navigation.instant 容易竞态失败
    load: ["[tex]/boldsymbol"]
  },
  tex: {
    inlineMath: [["\\(", "\\)"]],
    displayMath: [["\\[", "\\]"]],
    processEscapes: true,
    processEnvironments: true,
    packages: { "[+]": ["boldsymbol"] }
  },
  options: {
    ignoreHtmlClass: ".*|",
    processHtmlClass: "arithmatex"
  }
};

document$.subscribe(() => {
  // 首次载入由 MathJax 自动排版，输出组件就绪后再处理即时导航。
  if (!MathJax.startup?.output) return;
  MathJax.startup.output.clearCache();
  MathJax.typesetClear();
  MathJax.texReset();
  MathJax.typesetPromise();
});

"""保留首页欢迎语的目录链接。"""


def on_page_context(context, *, page, config, nav):
    # Material 默认跳过一级标题。首页只有欢迎语时，保留它的目录链接。
    if page.file.src_uri == "index.md" and len(page.toc.items) == 1:
        title = page.toc.items[0]
        if title.level == 1 and not title.children:
            title.level = 2

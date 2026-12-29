# LivePPT · 使用说明

[LivePPT](https://aipmandy.github.io/LivePPT/) · [JSON 示例](https://aipmandy.github.io/LivePPT/assets/usage.json)

## 如何把 README 做成能离线翻页的演示？

LivePPT 网页按行首的 # 或 ## 加空格分页，只预览标题和正文。需要离线分享时，在本机用生成器将 Markdown 写成独立 HTML。输出格式是 HTML，当前没有 PPTX 导出。

## 输入与预期结果

这是可离线核对的静态示例。只读取示例无需登录、上传或调用接口。

```json
{
  "input": {
    "markdown": "# 发布计划\n本周开放预览。\n\n## 下一步\n- 收集反馈。",
    "filename": "brief.md",
    "subtitle": "本周计划"
  },
  "expected": {
    "previewPages": 2,
    "headings": [
      "发布计划",
      "下一步"
    ],
    "visibleText": [
      "本周开放预览。",
      "收集反馈。"
    ],
    "localFile": "dist/brief.html",
    "mediaType": "text/html"
  }
}
```

## 操作顺序

1. 只读试算时按标题拆分示例，在网页试写区核对两页标题。
2. 如需离线文件，准备 Python 3.11+，从项目根目录进入 skills/public/LivePPT，将示例另存为 brief.md。
3. 在该目录运行 python3 scripts/build_from_readme.py brief.md --output dist/brief.html --subtitle "本周计划"，再离线打开文件，在第二页检查是否显示「收集反馈」。

## 限制与排错

网页试写框最多 5,000 个字符，只做标题与正文草图。本地生成器会处理封面和章节，最终页数可能不同。独立演示是七页中文示例。

没有分页时检查井号后的空格。「下一步」「总结」等章节会使用总结页版式。若正文消失，请将要点写成短横线加空格开头的列表。输入文件找不到时，先确认工作目录和 UTF-8 文件路径。选择未占用的输出文件名，避免覆盖旧稿。

## How do I turn a README into an offline slide deck?

The web preview splits headings that start with # or ## followed by a space. The local generator builds a standalone HTML deck for offline use. There is no PPTX export.

1. Split the sample at heading lines. The web preview should show two titles.
2. For a local build, use Python 3.11+ in skills/public/LivePPT and save the sample as brief.md.
3. From that folder run python3 scripts/build_from_readme.py brief.md --output dist/brief.html --subtitle "本周计划" and check for 收集反馈 on page two offline.

The browser accepts up to 5,000 characters. The generator builds its own cover and sections, so page counts can differ. The standalone demo has seven slides in Chinese.

Check the space after each heading marker. Summary sections such as 下一步 and 总结 show list items. Prefix each point with a dash and a space if a paragraph disappears. Resolve the UTF-8 input path from the project directory. Choose an unused output name.

## 来源与下一步 · References

- [网页试写](https://aipmandy.github.io/LivePPT/#playground)
- [七页中文演示](https://aipmandy.github.io/LivePPT/skills/public/LivePPT/demos/liveppt-promo/index.html)
- [本地生成步骤](https://aipmandy.github.io/LivePPT/#quickstart)
- [生成器参数](https://github.com/AIPMAndy/LivePPT/blob/1721cd4eb62c5afaaaced3406d99fec4d06556a3/skills/public/LivePPT/scripts/build_from_readme.py)
- [总结页版式](https://github.com/AIPMAndy/LivePPT/blob/1721cd4eb62c5afaaaced3406d99fec4d06556a3/skills/public/LivePPT/scripts/render_plan_to_html.py)

# Investor One-Pager

Create and refine investor-ready one-page pitch briefs (content drafts or editable PPTX) with dynamic domain-expert perspectives, strict factual boundaries, and a mandatory independent investor review-and-revise loop.

## Quick start

Install the Skill for your AI client, then ask:

> Create an English Investor One-Pager PPTX for our B2B workflow product targeting US Seed VCs.

> 帮我把这份项目材料压缩成面向日本早期投资人的中文一页式融资简介（One-Pager），先做专业投资人终审再修改定稿。

## Install

Clone directly into a client Skill directory, such as `~/.codex/skills/investor-one-pager`, `~/.claude/skills/investor-one-pager`, or `.agents/skills/investor-one-pager`:

```sh
git clone https://github.com/yumarea/investor-one-pager.git ~/.codex/skills/investor-one-pager
```

Or install via npm and copy into your repository's Skill directory:

```sh
npm install --save-dev investor-one-pager
mkdir -p .agents/skills
cp -R node_modules/investor-one-pager .agents/skills/investor-one-pager
```

## When it runs

- Creating or refactoring an Investor One-Pager, Investment Teaser, or one-page pitch brief/PPTX.
- Not a replacement for a full multi-slide Pitch Deck unless the user explicitly asks for a one-page summary first.

See [SKILL.md](SKILL.md), the [content architecture](references/content-architecture.md), and the [domain roles and investor review guide](references/roles-and-investor-review.md).

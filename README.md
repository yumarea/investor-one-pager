# Investor One-Pager

Turn product notes, traction figures and a funding request into a one-page pitch for a specific investor audience. Investor One-Pager guides your assistant through drafting, independent review from an investor’s perspective and revision. You can request a text draft or, in a client with PPTX support, an editable PowerPoint slide. The skill works without AICG.

## Try it

> Use investor-one-pager to turn our product notes and pilot results into an English PPTX for US seed investors. Show which customers have paid and flag any missing figures before the final review.

> 帮我把这份项目材料压缩成面向日本早期投资人的中文一页式融资简介（One-Pager），先做专业投资人终审再修改定稿。

Specify the output language, business stage and audience. If revenue figures are missing, the draft should identify what to supply and leave the number open. The final page should reflect the reviewer's changes.

## Install with npm

From the project root, use Bash or zsh to install the package and copy it from `node_modules` into the skill directory your client reads. This example uses `.agents/skills` and stops before copying if the skill folder already exists.

```sh
npm install --save-dev investor-one-pager &&
mkdir -p .agents/skills &&
mkdir .agents/skills/investor-one-pager &&
cp -R node_modules/investor-one-pager/. .agents/skills/investor-one-pager/ &&
grep -Fx 'name: investor-one-pager' .agents/skills/investor-one-pager/SKILL.md
```

The last command prints `name: investor-one-pager` when the entry file is in place. Open a new session in this project and check that your client lists `investor-one-pager` before trying a prompt.

## Install with Git instead

For personal use in Codex, clone the repository into your user skills directory.

```sh
git clone https://github.com/yumarea/investor-one-pager.git ~/.codex/skills/investor-one-pager
```

Other supported skill locations depend on your client, for example `~/.claude/skills/investor-one-pager` or `.agents/skills/investor-one-pager`.

## Scope

Use this skill to create an investment teaser or condense an existing pitch deck into one page. Preparing a full slide deck is a separate task.

See [SKILL.md](SKILL.md), the [content architecture](references/content-architecture.md), and the [domain roles and investor review guide](references/roles-and-investor-review.md).

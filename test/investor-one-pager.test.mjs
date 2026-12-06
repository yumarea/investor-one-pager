import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import test from 'node:test';
import { fileURLToPath } from 'node:url';

const ROOT = fileURLToPath(new URL('../', import.meta.url));

function parseFrontmatter(text) {
  const match = text.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n/);
  assert.ok(match, 'SKILL.md must start with YAML frontmatter');
  const nameMatch = match[1].match(/^name:\s*([a-z0-9-]+)\s*$/m);
  assert.ok(nameMatch, 'frontmatter must declare a kebab-case name');
  assert.match(match[1], /^description:/m, 'frontmatter must declare description');
  return { name: nameMatch[1], raw: match[1] };
}

function resolveRelativeLinks(markdown, baseFile) {
  const links = [...markdown.matchAll(/\[[^\]]+\]\(([^)]+)\)/g)].map((m) => m[1]);
  for (const target of links) {
    if (/^(?:https?:|mailto:|#)/i.test(target)) continue;
    const clean = target.split('#')[0];
    const resolved = path.resolve(path.dirname(baseFile), clean);
    assert.ok(fs.existsSync(resolved), `broken relative link ${target} in ${path.relative(ROOT, baseFile)}`);
  }
}

test('package manifest ships every required skill file cleanly', () => {
  const pkg = JSON.parse(fs.readFileSync(path.join(ROOT, 'package.json'), 'utf8'));
  assert.equal(pkg.name, 'investor-one-pager');
  assert.equal(pkg.license, 'Apache-2.0');
  for (const relative of pkg.files) {
    assert.ok(fs.existsSync(path.join(ROOT, relative)), `missing allowlisted file: ${relative}`);
  }
});

test('SKILL.md and README.md have valid frontmatter and working relative links', () => {
  const skillPath = path.join(ROOT, 'SKILL.md');
  const readmePath = path.join(ROOT, 'README.md');
  const skill = fs.readFileSync(skillPath, 'utf8');
  const readme = fs.readFileSync(readmePath, 'utf8');
  const meta = parseFrontmatter(skill);
  assert.equal(meta.name, 'investor-one-pager');
  resolveRelativeLinks(skill, skillPath);
  resolveRelativeLinks(readme, readmePath);
});

test('workflow contract enforces language confirmation, factuality, and investor review', () => {
  const skill = fs.readFileSync(path.join(ROOT, 'SKILL.md'), 'utf8');
  const arch = fs.readFileSync(path.join(ROOT, 'references/content-architecture.md'), 'utf8');
  const review = fs.readFileSync(path.join(ROOT, 'references/roles-and-investor-review.md'), 'utf8');

  assert.match(skill, /先确定成稿语言/);
  assert.match(skill, /不得编造数据/);
  assert.match(skill, /按项目添加专家角色/);
  assert.match(skill, /专业投资者终审并实际修改/);
  assert.match(arch, /投资主张/);
  assert.match(review, /30 秒理解/);
});

test('shipped files contain no personal paths, owner handles, or secret tokens', () => {
  const pkg = JSON.parse(fs.readFileSync(path.join(ROOT, 'package.json'), 'utf8'));
  const forbidden = [/\/Users\//, /yangyuhai/i, /sk-[A-Za-z0-9_-]{20,}/, /ghp_[A-Za-z0-9]{20,}/];
  for (const relative of pkg.files) {
    const content = fs.readFileSync(path.join(ROOT, relative), 'utf8');
    for (const pattern of forbidden) {
      assert.doesNotMatch(content, pattern, `unexpected match ${pattern} in ${relative}`);
    }
  }
});

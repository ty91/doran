import assert from "node:assert/strict";
import { test } from "node:test";
import { buildMeetingMarkdown } from "../src/lib/meeting-markdown.ts";

test("마크다운 복사에서 제목, 참석자, 본문의 분해된 한글을 완성형으로 정규화한다", () => {
  const meeting = { title: "261127 이노핏 회의", date: "2026-11-30", participants: ["태영"] };
  const content = "#### 개요\n* 중간 보고는 **12월 3일(목) 10시** 대전에서 진행";
  const composed = buildMeetingMarkdown(meeting, content);
  const decomposed = buildMeetingMarkdown(
    {
      ...meeting,
      title: meeting.title.normalize("NFD"),
      participants: meeting.participants.map((name) => name.normalize("NFD")),
    },
    content.normalize("NFD"),
  );
  assert.equal(decomposed, composed);
  assert.equal(decomposed, decomposed.normalize("NFC"));
  assert.ok(
    decomposed.startsWith("# 261127 이노핏 회의\n\n- **날짜**: 2026-11-30\n- **참석자**: 태영\n\n"),
  );
});

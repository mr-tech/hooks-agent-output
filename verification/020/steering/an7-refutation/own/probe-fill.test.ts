/* eslint-disable */
// refutation probe: per sample, edit, undo and redo each timed from the call to the end of flush; fresh-load diff after each (untimed, once per member and size)
import { appendFileSync, readFileSync } from 'fs';
import { it, vi } from 'vitest';
import { caret, flush, freshLoadDiff, protoEditor, textOf } from './harness';
import type { Form } from './harness';
import { startEngine } from '~/utils/markdown/engine';
vi.mock('~/env.mjs', () => ({ env: {} }));
const OUT = process.env.RF_OUT!; const FORM = (process.env.RF_FORM ?? 'base') as Form;
const SAMPLES = Number(process.env.RF_SAMPLES ?? 11); const ROUNDS = 5;
const NS = (process.env.RF_NS ?? '200,500,1000').split(',').map(Number);
const median = (xs: number[]) => { const s = [...xs].sort((a, b) => a - b); return s[Math.floor(s.length / 2)]; };
const FILL = process.env.RF_FILL ?? 'a🙂'; const L = (n: number, own: Record<number, string>) => Array.from({ length: n }, (_, i) => own[i] ?? FILL).join('\n');
it(`refute ${FORM}`, async () => {
  await startEngine();
  for (const n of NS) {
    const mid = Math.floor(n / 2);
    const members: Array<[string, string, (e: any) => void, (e: any) => void]> = [
      ['third backtick at the end of line 2', L(n, { 2: '``' }), (e) => caret(e, 2, 'end'), (e) => e.insertText('`')],
      ['Backspace at the end of ``` on line 2', L(n, { 2: '```' }), (e) => caret(e, 2, 'end'), (e) => e.deleteBackward('character')],
      ['third backtick closing a fence mid-text', L(n, { 2: '```', [mid]: '``' }), (e) => caret(e, mid, 'end'), (e) => e.insertText('`')],
      ['Backspace at the end of the closing ``` mid-text', L(n, { 2: '```', [mid]: '```' }), (e) => caret(e, mid, 'end'), (e) => e.deleteBackward('character')],
    ];
    for (const [name, text, place, press] of members) {
      const e = await protoEditor(text, FORM);
      const before = textOf(e, FORM); let after = ''; let ok = true;
      const R: any = { edit: [], undo: [], redo: [] };
      const diffs: any = {};
      for (let r = 0; r < ROUNDS; r += 1) {
        const xs: any = { edit: [], undo: [], redo: [] };
        for (let k = 0; k < SAMPLES; k += 1) {
          place(e); await flush();
          let t = performance.now(); press(e); await flush(); xs.edit.push(performance.now() - t);
          after = textOf(e, FORM);
          if (r === 0 && k === 0) diffs.edit = freshLoadDiff(e, FORM).length;
          t = performance.now(); e.undo(); await flush(); xs.undo.push(performance.now() - t);
          if (textOf(e, FORM) !== before) ok = false;
          if (r === 0 && k === 0) diffs.undo = freshLoadDiff(e, FORM).length;
          t = performance.now(); e.redo(); await flush(); xs.redo.push(performance.now() - t);
          if (textOf(e, FORM) !== after) ok = false;
          if (r === 0 && k === 0) diffs.redo = freshLoadDiff(e, FORM).length;
          e.undo(); await flush();
        }
        for (const p of ['edit', 'undo', 'redo']) R[p].push({ medianMs: +median(xs[p]).toFixed(3), load: readFileSync('/proc/loadavg', 'utf8').trim() });
      }
      appendFileSync(OUT, JSON.stringify({ form: FORM, n, member: name, edit: median(R.edit.map((x: any) => x.medianMs)), undo: median(R.undo.map((x: any) => x.medianMs)), redo: median(R.redo.map((x: any) => x.medianMs)), freshDiffs: diffs, textsOk: ok, restored: textOf(e, FORM) === before, rounds: R }) + '\n');
    }
  }
}, 3_000_000);

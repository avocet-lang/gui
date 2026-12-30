import assert from 'node:assert/strict';
import test from 'node:test';
import { joinWrappedLists, missingSignatures } from './api-snapshot.mjs';

const text = 'gui.ui.text\tpub fn text<M>(content: str, props: Text = Text {}) -> Node<M>';
const variant = 'gui.layout.Align\tvariant Center';
const baseline = [variant, text];

test('API comparison allows additions and ignores entry order', () => {
    const added = 'gui.layout.Align\tvariant Stretch';
    assert.deepEqual(missingSignatures(baseline, [text, added, variant]), []);
});

test('API comparison reports a removed enum member', () => {
    assert.deepEqual(missingSignatures(baseline, [text]), [variant]);
});

test('API comparison reports a changed function default', () => {
    const changed = text.replace(' = Text {}', '');
    assert.deepEqual(missingSignatures(baseline, [variant, changed]), [text]);
});

test('Line breaks added by the formatter do not change a signature', () => {
    const wrapped = 'pub fn text<M>(\n    content: str,\n    sizes: [i64] = [\n        1,\n        2,\n    ],\n    props: Text = Text {\n        size: 1.0,\n    },\n) -> Node<M>';
    assert.equal(joinWrappedLists(wrapped), 'pub fn text<M>(content: str, sizes: [i64] = [1, 2], props: Text = Text { size: 1.0 }) -> Node<M>');
    assert.equal(joinWrappedLists(wrapped.replaceAll('\n', '\r\n')), joinWrappedLists(wrapped));
});

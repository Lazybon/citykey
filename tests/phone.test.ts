import { test } from 'node:test';
import assert from 'node:assert/strict';
import { editPhone, formatPhone, normalizePhone, phoneError } from '../src/lib/phone.ts';

test('local and international formats round-trip without losing digits', () => {
  for (const raw of ['89991234567', '79991234567', '9991234567', '+7 (999) 123-45-67', '8 999 123‑45‑67']) {
    assert.equal(formatPhone(raw), '+7 (999) 123-45-67');
    assert.equal(normalizePhone(raw), '+79991234567');
  }
  assert.equal(normalizePhone(formatPhone('+44 20 7946 0958')), '+442079460958');
  for (const raw of ['+7999123456', '8999123456', '+799912345678', '+00000000000', '123', '+7999a1234567']) {
    assert.equal(normalizePhone(raw), '');
    assert.ok(phoneError(formatPhone(raw)));
  }
});

test('typing, editing a group and backspacing across separators', () => {
  let phone = '';
  for (const char of '89991234567') phone = editPhone(phone, phone + char, phone.length + 1, 'insertText').value;
  assert.equal(phone, '+7 (999) 123-45-67');
  assert.deepEqual(editPhone(phone, '+7 (999) 183-45-67', 11, 'insertText'), {value: '+7 (999) 183-45-67', caret: 11});
  assert.equal(editPhone(phone, '+7 (999) 12345-67', 12, 'deleteContentBackward').value, '+7 (999) 124-56-7');
  assert.equal(editPhone('+7 (999)', '+7 (999', 7, 'deleteContentBackward').value, '+7 (99');
  assert.equal(editPhone('+7', '+', 1, 'deleteContentBackward').value, '');
});

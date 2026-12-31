const separators = /[\s()\-‐‑–]/g;
const digits = (value: string) => value.replace(/\D/g, '');

// A leading 8 or 7 without a plus is a trunk or country prefix in this form.
// Other countries use an explicit international prefix.
export function normalizePhone(value: string) {
  const number = value.replace(separators, '');
  if (/^\+7\d{10}$/.test(number)) return number;
  if (/^[78]\d{10}$/.test(number)) return '+7' + number.slice(1);
  if (/^[1-69]\d{9}$/.test(number)) return '+7' + number;
  if (/^\+[1-689]\d{9,14}$/.test(number)) return number;
  return '';
}

export function formatPhone(value: string) {
  const raw = value.replace(separators, '');
  if (!raw || raw === '+') return raw;
  if (!/^\+?\d+$/.test(raw)) return value;
  if (raw.startsWith('+') && !raw.startsWith('+7')) return raw;
  const local = raw.replace(/^(?:\+7|7|8)/, '');
  let result = '+7';
  if (local) result += ' (' + local.slice(0, 3);
  if (local.length >= 3) result += ')';
  if (local.length > 3) result += ' ' + local.slice(3, 6);
  if (local.length > 6) result += '-' + local.slice(6, 8);
  if (local.length > 8) result += '-' + local.slice(8);
  return result;
}

export function phoneError(value: string) {
  if (normalizePhone(value)) return '';
  if (!value) return 'Введите номер телефона.';
  if (/^\+7[\d ()-]*$/.test(value)) {
    const missing = 11 - digits(value).length;
    if (missing === 1) return 'Введите ещё одну цифру номера.';
    if (missing > 1) return 'После +7 нужно 10 цифр.';
    if (missing < 0) return 'В номере есть лишние цифры.';
  }
  return 'Проверьте номер. Для другой страны начните с + и кода страны.';
}

// The browser has already applied the edit. Keep the caret tied to the same digit.
export function editPhone(previous: string, raw: string, caret: number, inputType: string) {
  if (inputType.startsWith('delete') && raw.length < previous.length &&
      digits(raw) === digits(previous) && previous.startsWith('+7')) {
    if (inputType === 'deleteContentBackward') {
      const index = raw.slice(0, caret).search(/\d\D*$/);
      if (index >= 0) {
        raw = raw.slice(0, index) + raw.slice(caret);
        caret = index;
      }
    } else {
      raw = raw.slice(0, caret) + raw.slice(caret).replace(/^\D*\d/, '');
    }
  }
  if (raw === '+' && previous === '+7' && inputType.startsWith('delete')) raw = '';
  const value = formatPhone(raw);
  if (caret >= raw.length) return { value, caret: value.length };
  let remaining = digits(raw.slice(0, caret)).length + digits(value).length - digits(raw).length;
  let position = 0;
  while (position < value.length && remaining > 0) {
    if (/\d/.test(value[position])) remaining--;
    position++;
  }
  return { value, caret: position };
}

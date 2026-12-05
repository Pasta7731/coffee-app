/** Removes spaces and dashes: "081-234 5678" -> "0812345678". */
export const normalizePhone = (value: string) => value.replace(/[\s-]/g, "");

/** Thai mobile/landline: 10 digits starting with 0. */
export const isValidPhone = (value: string) =>
  /^0\d{9}$/.test(normalizePhone(value));

export const phoneError = "กรุณากรอกเบอร์โทร 10 หลัก ขึ้นต้นด้วย 0";

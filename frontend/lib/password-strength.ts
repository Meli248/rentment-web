export function passwordScore(password: string) {
  return [/.{8,}/, /[a-z]/i, /\d/, /[^a-z0-9]/i].filter((rule) => rule.test(password)).length;
}
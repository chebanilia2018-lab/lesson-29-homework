export function ageClassification(num) {
  if (typeof num !== 'number' || Number.isNaN(num)) return null;
  if (num < 0) return null;
  if (num <= 24) return 'Дитинство';
  if (num <= 44) return 'Молодість';
  if (num <= 65) return 'Зрілість';
  if (num <= 75) return 'Старість';
  if (num <= 90) return 'Довголіття';
  if (num <= 122) return 'Рекорд';
  return 'Неможливо';
}


export function getWeekDay(num) {
  const days = [
    'Понеділок',
    'Вівторок',
    'Середа',
    'Четвер',
    "Пʼятниця",
    'Субота',
    'Неділя'
  ];

  if (typeof num !== 'number' || num < 1 || num > 7) return null;

  return days[num - 1];
}
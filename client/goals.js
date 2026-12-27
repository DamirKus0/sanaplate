// Health Canada, Dietary Reference Intakes, EER. Строка коэффициентов:
// константа, возраст в годах, рост в см, масса в кг.
const adult = {
  male: {
    inactive:   [753.07, -10.83, 6.50, 14.10],
    low:        [581.47, -10.83, 8.30, 14.94],
    active:     [1004.82, -10.83, 6.52, 15.91],
    veryActive: [-517.88, -10.83, 15.61, 19.11],
  },
  female: {
    inactive:   [584.90, -7.01, 5.72, 11.71],
    low:        [575.77, -7.01, 6.60, 12.14],
    active:     [710.25, -7.01, 6.54, 12.34],
    veryActive: [511.83, -7.01, 9.07, 12.56],
  },
};

const teen = {
  male: {
    inactive:   [-447.51, 3.68, 13.01, 13.15],
    low:        [19.12, 3.68, 8.62, 20.28],
    active:     [-388.19, 3.68, 12.66, 20.46],
    veryActive: [-671.75, 3.68, 15.38, 23.25],
  },
  female: {
    inactive:   [55.59, -22.25, 8.43, 17.07],
    low:        [-297.54, -22.25, 12.77, 14.73],
    active:     [-189.55, -22.25, 11.74, 18.34],
    veryActive: [-709.59, -22.25, 18.22, 14.25],
  },
};

export function calculateGoals({ weight, height, age, sex, activity }) {
  const coefficients = age < 19 ? teen : adult;
  const [base, years, cm, kg] = coefficients[sex][activity];
  const growth = age < 19 ? 20 : 0;
  const kcal = base + years * age + cm * height + kg * weight + growth;
  return {
    calories: Math.round(kcal),
    protein: Math.round(kcal * 0.20 / 4),
    fat: Math.round(kcal * 0.30 / 9),
    carbs: Math.round(kcal * 0.50 / 4),
  };
}

const activityHints = {
  inactive: 'В основном сидите, двигаетесь по дому и немного ходите пешком.',
  low: 'Помимо обычных дел, около часа в день ходите быстрым шагом.',
  active: 'Много двигаетесь и регулярно тренируетесь в течение дня.',
  veryActive: 'Ежедневно сочетаете длительные нагрузки и интенсивные тренировки.',
};

function decimal(input) {
  const value = input.value.trim();
  return /^\d+([.,]\d+)?$/.test(value) ? Number(value.replace(',', '.')) : NaN;
}

export function setupCalculator(save) {
  const form = document.querySelector('#estimate-form');
  const fields = form.elements;
  const hint = document.querySelector('#activity-hint');
  const initialHint = hint.textContent;
  const error = document.querySelector('#estimate-error');
  const submit = form.querySelector('button[type="submit"]');
  const modes = document.querySelectorAll('.goal-mode button');

  function showMode(active) {
    for (const mode of modes) {
      const selected = mode === active;
      mode.setAttribute('aria-pressed', String(selected));
      document.getElementById(mode.getAttribute('aria-controls')).hidden = !selected;
    }
  }
  for (const mode of modes) mode.addEventListener('click', () => showMode(mode));
  document.querySelector('#goals').addEventListener('close', () => showMode(modes[0]));

  function preview() {
    const weight = decimal(fields.weight);
    const height = decimal(fields.height);
    const age = fields.age.valueAsNumber;
    const sex = fields.sex.value;
    const activity = fields.activity.value;
    hint.textContent = activityHints[activity] ?? initialHint;

    // Ограничения ввода помогают заметить ошибки в единицах измерения.
    let message = '';
    if (fields.weight.value && !(weight >= 20 && weight <= 500)) {
      message = 'Проверьте вес. Допустимый ввод от 20 до 500 кг.';
    } else if (fields.height.value && !(height >= 100 && height <= 250)) {
      message = 'Укажите рост в сантиметрах от 100 до 250.';
    } else if (fields.age.value && !fields.age.validity.valid) {
      message = 'Укажите возраст в полных годах от 14 до 120.';
    }

    const result = !message && form.checkValidity()
      ? calculateGoals({ weight, height, age, sex, activity })
      : null;
    error.textContent = message;
    submit.disabled = !result;
    for (const output of form.querySelectorAll('[data-result]')) {
      output.textContent = result ? result[output.dataset.result].toLocaleString('ru-RU') : '—';
    }
    return result;
  }

  form.addEventListener('input', preview);
  form.addEventListener('submit', event => {
    event.preventDefault();
    const result = preview();
    if (result) save(result);
  });
}

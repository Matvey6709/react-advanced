import * as yup from 'yup';

export const createUserSchema = yup.object({
  surname: yup.string().typeError('Фамилия должна быть строкой').required('Введите фамилию'),
  name: yup
    .string()
    .typeError('Имя должно быть строкой')
    .required('Введите имя')
    .min(2, 'Имя должно содержать минимум 2 символа')
    .max(50, 'Имя должно содержать не больше 50 символов'),
  patronymic: yup.string().typeError('Отчество должно быть строкой'),
  email: yup
    .string()
    .typeError('Почта должна быть строкой')
    .required('Введите почту')
    .email('Введите корректную почту'),
  password: yup
    .string()
    .typeError('Пароль должен быть строкой')
    .required('Введите пароль')
    .min(10, 'Пароль должен содержать минимум 10 символов'),
});

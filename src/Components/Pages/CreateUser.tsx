import { Controller, useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import { InferType } from 'yup';
import { Input } from '@/Components/UI/Input';
import { createUserSchema } from './schema';
import styles from './CreateUser.module.scss';

export const CreateUser = () => {
  const form = useForm({
    resolver: yupResolver(createUserSchema),
    defaultValues: {
      surname: '',
      name: '',
      patronymic: '',
      email: '',
      password: '',
    },
  });

  const onSubmit = (data: InferType<typeof createUserSchema>) => {
    console.log(data);
  };

  return (
    <form className={styles.form} onSubmit={form.handleSubmit(onSubmit)} noValidate>
      <h2>Создание пользователя</h2>
      <Controller
        name="surname"
        control={form.control}
        render={({ field }) => (
          <Input
            name={field.name}
            type="text"
            value={field.value}
            onChange={field.onChange}
            label="Фамилия"
            error={form.formState.errors.surname?.message}
          />
        )}
      />
      <Controller
        name="name"
        control={form.control}
        render={({ field }) => (
          <Input
            name={field.name}
            type="text"
            value={field.value}
            onChange={field.onChange}
            label="Имя"
            error={form.formState.errors.name?.message}
          />
        )}
      />
      <Controller
        name="patronymic"
        control={form.control}
        render={({ field }) => (
          <Input
            name={field.name}
            type="text"
            value={field.value || ''}
            onChange={field.onChange}
            label="Отчество"
            error={form.formState.errors.patronymic?.message}
          />
        )}
      />
      <Controller
        name="email"
        control={form.control}
        render={({ field }) => (
          <Input
            name={field.name}
            type="text"
            value={field.value}
            onChange={field.onChange}
            label="Почта"
            error={form.formState.errors.email?.message}
          />
        )}
      />
      <Controller
        name="password"
        control={form.control}
        render={({ field }) => (
          <Input
            name={field.name}
            type="password"
            value={field.value}
            onChange={field.onChange}
            label="Пароль"
            error={form.formState.errors.password?.message}
          />
        )}
      />
      <button type="submit">Создать пользователя</button>
    </form>
  );
};

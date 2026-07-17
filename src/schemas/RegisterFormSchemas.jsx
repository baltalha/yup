import * as yup from 'yup';

export const registerFormSchemas = yup.object().shape({
    email: yup.string().email("email geçerli değil").required("email adresi zorunlu"),
    age: yup.number().positive("pozitiif değer giriniz").integer("tam sayı giriniz").required("yaş alanı zorunlu"),
    password: yup.string().required("şifre alanı zorunlu"),
    confirmPassword: yup.string().required("şifre tekrarı zorunlu").oneOf([yup.ref('password', yup.password)], 'şifreler eşleşmiyor'),
    term: yup.boolean().required("seçilmesi zorunlu")
})
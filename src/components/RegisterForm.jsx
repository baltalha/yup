import React from 'react'
import { useFormik } from 'formik';
import { registerFormSchemas } from '../schemas/RegisterFormSchemas';
function RegisterForm() {
    const submit = (values, action) => {
        setTimeout(() => {
            action.resetForm();
        }, 2000)
    }

    const { values, errors, handleChange, handleSubmit } = useFormik({
        initialValues: {
            email: '',
            age: '',
            password: '',
            confirmPassword: '',
            term: ''
        },

        validationSchema: registerFormSchemas,
        onSubmit: submit
    });

    return (
        <div>
            <form onSubmit={handleSubmit}>
                <div className='inputDiv'>


                    <label>E-mail</label>
                    <input type="text" id='email' placeholder='E-mail Giriniz'
                        value={values.email} onChange={handleChange} />
                    {errors.email && <p className='input-error'>{errors.email}</p>}

                </div>

                <div className='inputDiv'>


                    <label>yaş</label>
                    <input type="number" id='age' placeholder='yaşınızı Giriniz'
                        value={values.age} onChange={handleChange} />
                    {errors.age && <p className='input-error'>{errors.age}</p>}

                </div>

                <div className='inputDiv'>


                    <label>Şifre</label>
                    <input type="password" id='password' placeholder='şifrenizi Giriniz'
                        value={values.password} onChange={handleChange} />
                    {errors.password && <p className='input-error'>{errors.password}</p>}

                </div>

                <div className='inputDiv'>


                    <label>Şifre tekrarı</label>
                    <input type="password" id='confirmPassword' placeholder='tekrar şifrenizi Giriniz'
                        value={values.confirmPassword} onChange={handleChange} />
                    {errors.confirmPassword && <p className='input-error'>{errors.confirmPassword}</p>}

                </div>
                <div className='inputDiv'>

                    <div style={{ display: 'flex', flexDirection: 'row', alignItems: 'center', justifyContent: 'flex-start' }}>
                        <label>Kullanıcı Sözleşmesini Kabul Ediyorum</label>
                        <input style={{ width: '20px', height: '10px' }} type="checkbox" id='term'
                            value={values.term} onChange={handleChange} />
                    </div>

                    {errors.term && <p className='input-error'>{errors.term}</p>}
                </div>

                <button type='submit' className='button'>Kaydet</button>
            </form>
        </div>
    )
}

export default RegisterForm